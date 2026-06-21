import base64
import io

import cv2
import numpy as np
import shap
import tensorflow as tf
from PIL import Image


def load_image_file(file_bytes):
    """Load uploaded bytes into a PIL RGB image."""
    image = Image.open(io.BytesIO(file_bytes))
    if image.mode != "RGB":
        image = image.convert("RGB")
    return image


def preprocess_image(image, target_size=(224, 224)):
    """Resize and normalize the image for model prediction."""
    resized = image.resize(target_size, Image.BILINEAR)
    array = np.asarray(resized, dtype=np.float32)
    array = array / 255.0
    return np.expand_dims(array, axis=0)


def _get_last_conv_layer(model):
    for layer in reversed(model.layers):
        if isinstance(layer, tf.keras.layers.Conv2D):
            return layer.name
    raise ValueError("No Conv2D layer found in the model.")


def _compute_gradcam_heatmap(model, preprocessed_image, class_index):
    last_conv_name = _get_last_conv_layer(model)
    grad_model = tf.keras.models.Model(
        inputs=model.input,
        outputs=[
            model.get_layer(last_conv_name).output,
            model.output
        ]
    )

    with tf.GradientTape() as tape:
        tape.watch(grad_model.inputs[0])
        conv_outputs, predictions = grad_model(preprocessed_image)
        loss = predictions[:, class_index]

    grads = tape.gradient(loss, conv_outputs)
    if grads is None:
        raise RuntimeError("Gradient computation failed for Grad-CAM")

    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))
    conv_outputs = conv_outputs[0]
    heatmap = tf.reduce_sum(conv_outputs * pooled_grads, axis=-1)
    heatmap = tf.maximum(heatmap, 0)
    heatmap = heatmap / (tf.reduce_max(heatmap) + tf.keras.backend.epsilon())
    
    # Upscale heatmap to 224x224
    heatmap = tf.expand_dims(heatmap, axis=-1)
    heatmap = tf.image.resize(heatmap, (224, 224))
    heatmap = tf.squeeze(heatmap)

    return heatmap.numpy()

def _encode_image_to_base64(image_array):
    image = Image.fromarray(image_array.astype(np.uint8))
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    base64_png = base64.b64encode(buffer.getvalue()).decode("utf-8")
    return f"data:image/png;base64,{base64_png}"


def _create_gradcam_overlay(original_image, heatmap, alpha=0.6):
    """Create Grad-CAM overlay on the original image."""
    target_size = (224, 224)
    
    # Resize original image to model input size
    rgb_image = original_image.convert("RGB").resize(target_size, Image.BILINEAR)
    image_array = np.asarray(rgb_image, dtype=np.uint8)

    # Ensure heatmap is 2D and scaled to 0-1
    if len(heatmap.shape) == 3:
        heatmap = np.mean(heatmap, axis=2)
    heatmap = np.clip(heatmap, 0, 1)

    # Convert heatmap to 0-255 range
    heatmap_uint8 = np.uint8(255 * heatmap)
    
    # Apply colormap (JET)
    heatmap_color = cv2.applyColorMap(heatmap_uint8, cv2.COLORMAP_JET)
    heatmap_rgb = cv2.cvtColor(heatmap_color, cv2.COLOR_BGR2RGB)

    # Blend heatmap with original image
    overlay = cv2.addWeighted(heatmap_rgb, alpha, image_array, 1 - alpha, 0)
    
    return overlay


def _compute_shap_summary(model, preprocessed_image, class_index):
    try:
        explainer = shap.GradientExplainer(model, preprocessed_image)
        shap_values = explainer.shap_values(preprocessed_image)

        if isinstance(shap_values, list):
            shap_map = np.asarray(shap_values[class_index])[0]
        else:
            shap_map = np.asarray(shap_values)[0]

        shap_map = shap_map.astype(np.float32)
        mean_abs = np.mean(np.abs(shap_map), axis=(0, 1)).tolist()
        return {
            "note": "SHAP feature contributions for the model's predicted class.",
            "shape": shap_map.shape,
            "mean_abs_rgb": [float(v) for v in mean_abs],
            "min": float(np.min(shap_map)),
            "max": float(np.max(shap_map)),
        }
    except Exception as exc:
        return {
            "note": "SHAP explainability could not be generated.",
            "error": str(exc),
        }


def get_explainability_data(model, original_image, preprocessed_image, class_index):
    heatmap = _compute_gradcam_heatmap(model, preprocessed_image, class_index)
    overlay = _create_gradcam_overlay(original_image, heatmap)
    gradcam_image = _encode_image_to_base64(overlay)
    shap_data = _compute_shap_summary(model, preprocessed_image, class_index)
    return gradcam_image, shap_data

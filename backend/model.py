from pathlib import Path
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.models import load_model

CLASS_NAMES = [
    "Actinic Keratoses",
    "Basal Cell Carcinoma",
    "Benign Keratosis",
    "Dermatofibroma",
    "Melanoma",
    "Melanocytic Nevus",
    "Vascular Lesion"
]

_model = None


def build_skin_cnn_model(input_shape=(224, 224, 3), num_classes=7):

    model = models.Sequential([
        layers.Input(shape=input_shape),

        layers.Conv2D(
            32, (3, 3),
            activation="relu",
            padding="same",
            name="conv_block_1"
        ),
        layers.MaxPooling2D((2, 2)),

        layers.Conv2D(
            64, (3, 3),
            activation="relu",
            padding="same",
            name="conv_block_2"
        ),
        layers.MaxPooling2D((2, 2)),

        layers.Conv2D(
            128, (3, 3),
            activation="relu",
            padding="same",
            name="conv_block_3"
        ),
        layers.MaxPooling2D((2, 2)),

        layers.Flatten(),

        layers.Dense(128, activation="relu"),

        layers.Dropout(0.35),

        layers.Dense(num_classes, activation="softmax")
    ])

    model.compile(
        optimizer="adam",
        loss="categorical_crossentropy",
        metrics=["accuracy"]
    )

    return model


def get_skin_model():
    global _model
    if _model is None:
        model_path = Path(__file__).resolve().parent / "models" / "skin_model.h5"
        if not model_path.exists():
            raise FileNotFoundError(f"Model file not found: {model_path}")
        _model = load_model(str(model_path), compile=False)

    return _model




def decode_prediction(prediction):

    index = int(np.argmax(prediction))

    label = CLASS_NAMES[index]

    confidence = float(np.max(prediction))

    return {
        "label": label,
        "confidence": round(confidence, 4),
        "index": index
    }
         




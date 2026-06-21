import os
import numpy as np
import pandas as pd
import tensorflow as tf

from sklearn.model_selection import train_test_split
from sklearn.utils.class_weight import compute_class_weight
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.utils import to_categorical

# =========================
# PATHS
# =========================
CSV_PATH = "dataset/archive/dataverse_files/HAM10000_metadata.csv"
IMAGE_DIR = "dataset/archive/dataverse_files/HAM10000_images_combined_600x450"

# =========================
# LOAD DATASET
# =========================
df = pd.read_csv(CSV_PATH)

labels = sorted(df["dx"].unique())
label_map = {label: idx for idx, label in enumerate(labels)}

print("Classes:", labels)

images = []
targets = []

# =========================
# LOAD IMAGES
# =========================
for _, row in df.iterrows():
    img_path = os.path.join(IMAGE_DIR, row["image_id"] + ".jpg")

    if os.path.exists(img_path):
        img = load_img(img_path, target_size=(224, 224))
        img = img_to_array(img) / 255.0

        images.append(img)
        targets.append(label_map[row["dx"]])

X = np.array(images)
y = np.array(targets)

print("Total images:", len(X))

# =========================
# TRAIN TEST SPLIT (IMPORTANT: STRATIFY)
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# =========================
# CLASS WEIGHTS (IMPORTANT FIX)
# =========================
class_weights = compute_class_weight(
    class_weight="balanced",
    classes=np.unique(y_train),
    y=y_train
)

class_weights = dict(enumerate(class_weights))
print("Class Weights:", class_weights)

# =========================
# ONE HOT ENCODING
# =========================
y_train = to_categorical(y_train, num_classes=len(labels))
y_test = to_categorical(y_test, num_classes=len(labels))

# =========================
# MODEL (CNN)
# =========================
model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(224, 224, 3)),

    tf.keras.layers.Conv2D(32, 3, activation="relu", padding="same"),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Conv2D(64, 3, activation="relu", padding="same"),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Conv2D(128, 3, activation="relu", padding="same"),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.3),

    tf.keras.layers.Dense(len(labels), activation="softmax")
])

# =========================
# COMPILE MODEL
# =========================
model.compile(
    optimizer="adam",
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# =========================
# TRAIN MODEL
# =========================
history = model.fit(
    X_train,
    y_train,
    validation_data=(X_test, y_test),
    epochs=15,
    batch_size=32,
    class_weight=class_weights
)

# =========================
# SAVE MODEL
# =========================
os.makedirs("backend/models", exist_ok=True)

model.save("backend/models/skin_model.h5")

print(" Model saved successfully!")
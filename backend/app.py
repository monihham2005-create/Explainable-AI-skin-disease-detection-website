import io

import numpy as np
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from model import get_skin_model, decode_prediction
from utils import (
    get_explainability_data,
    load_image_file,
    preprocess_image,
)

app = FastAPI(
    title="Explainable AI Skin Disease Detection API",
    description="FastAPI backend for skin disease inference with Grad-CAM and SHAP explainability.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = get_skin_model()

_ = model.predict(np.zeros((1, 224, 224, 3)))

@app.get("/api/health")
def health_check():
    return {"status": "ok", "detail": "API is healthy."}


@app.post("/api/predict")
async def predict_skin_disease(image: UploadFile = File(...)):
    try:
        file_bytes = await image.read()
        original_image = load_image_file(file_bytes)
        preprocessed = preprocess_image(original_image)

        prediction = model.predict(preprocessed)

        result = decode_prediction(prediction[0])

        try:
            gradcam_image, shap_data = get_explainability_data(
                model,
                original_image,
                preprocessed,
                result["index"]
            )
        except Exception as e:
            print("Explainability failed:", e)
            gradcam_image, shap_data = None, None

        response = {
            "imageName": image.filename,
            "label": result["label"],
            "confidence": float(result["confidence"]),
            "gradcam": gradcam_image,
            "shap": shap_data,
        }

        return JSONResponse(content=response)

    except Exception as exc:
        print("ERROR:", exc)
        return JSONResponse(
            status_code=500,
            content={
                "error": "Failed to process image.",
                "detail": str(exc)
            },
        )
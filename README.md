# Explainable AI-guided Skin Disease Detection

A full-stack demo application for skin disease detection using React, Tailwind CSS, FastAPI, TensorFlow, OpenCV, and explainable AI techniques like Grad-CAM and SHAP.

## Project Structure

- `frontend/` - React + Vite UI with 5-page navigation and dark medical theme.
- `backend/` - FastAPI server with image upload, CNN inference, Grad-CAM overlays, and SHAP explainability.
- `dataset/` - Existing dataset archive directory (not required for initial demo).

## Run the project

### Backend

1. Open a terminal in `backend/`.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the API:
   ```bash
   uvicorn app:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend

1. Open a terminal in `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```

### Access

Open `http://localhost:5173` in your browser. The detection page sends requests to `http://localhost:8000/api/predict`.

## Notes

- The backend model is a demo CNN architecture and can be extended with real training data.
- Explainability outputs include Grad-CAM overlays and SHAP fallback summaries.

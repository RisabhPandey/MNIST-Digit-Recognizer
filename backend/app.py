from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image
import io
import os

app = FastAPI(title="MNIST Digit Recognizer API")

# Allow frontend to call the API (important for local development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # tighten this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model once at startup
MODEL_PATH = "mnist_cnn_model.keras"
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model not found at {MODEL_PATH}")

model = load_model(MODEL_PATH)
print("Model loaded successfully!")

@app.get("/")
def home():
    return {"message": "MNIST Digit Recognizer API is running", "endpoints": ["/predict/", "/docs"]}

@app.post("/predict/")
async def predict_digit(file: UploadFile = File(...)):
    try:
        # Validate file type
        if not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="File must be an image")

        # Read & preprocess image (same as your original code)
        image_data = await file.read()
        image = Image.open(io.BytesIO(image_data)).convert("L")  # grayscale
        image = image.resize((28, 28))

        img_array = np.array(image).astype("float32") / 255.0
        img_array = img_array.reshape(1, 28, 28, 1)

        # Prediction
        prediction = model.predict(img_array, verbose=0)
        predicted_digit = int(np.argmax(prediction))
        confidence = float(np.max(prediction))

        return {
            "predicted_digit": predicted_digit,
            "confidence": round(confidence, 4),
            "probabilities": {str(i): round(float(p), 4) for i, p in enumerate(prediction[0])}
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
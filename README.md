# ✨ MNIST Digit Recognizer (CNN)

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-%23FF6F00.svg?style=flat&logo=TensorFlow&logoColor=white)](https://www.tensorflow.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)

A full-stack web application that predicts handwritten digits (0-9) using a trained Convolutional Neural Network (CNN). Users can either upload an image of a handwritten digit or draw one directly on the interactive canvas.

**📂 GitHub Repository:** [RisabhPandey/MNIST-Digit-Recognizer](https://github.com/RisabhPandey/MNIST-Digit-Recognizer)

---

## 🚀 Features

* **Interactive Canvas:** Draw digits directly in the browser with mouse or touch support.
* **Image Upload:** Upload an existing image file to be evaluated by the model.
* **Real-time Prediction:** Displays the predicted digit, the model's confidence score, and a full probability breakdown for all digits (0–9).
* **RESTful API:** Backend powered by FastAPI for fast and efficient model inference.

---

## 🧠 Model Architecture

The digit recognition model was built using **TensorFlow/Keras** with the following architecture:

1. **Input Layer:** Accepts 28×28 grayscale images (normalized pixel values).
2. **Convolutional Blocks:**
   * `Conv2D` layers for feature extraction.
   * `MaxPooling2D` layers for spatial downsampling.
3. **Regularization:** `Dropout` layers to prevent overfitting.
4. **Fully Connected Layers:**
   * `Dense` layers for classification.
   * Softmax output layer producing probabilities for digits 0–9.

---

## 📂 Project Structure

```text
📦 MNIST-Digit-Recognizer
 ┣ 📂 backend
 ┃ ┣ 📜 app.py                 # FastAPI application and routing
 ┃ ┣ 📜 mnist_cnn_model.keras  # Pre-trained Keras CNN model
 ┃ ┗ 📜 requirements.txt       # Python dependencies
 ┣ 📂 frontend
 ┃ ┣ 📜 index.html             # Main UI
 ┃ ┣ 📜 style.css              # Styling and layout
 ┃ ┗ 📜 script.js              # Canvas drawing logic and API fetching
 ┗ 📜 README.md
```

---

## 💻 Local Installation & Setup

To run this project on your local machine, follow these steps:

**1. Clone the repository**
```bash
git clone https://github.com/RisabhPandey/MNIST-Digit-Recognizer.git
cd MNIST-Digit-Recognizer
```

**2. Create and activate a virtual environment**

On Windows:
```bash
python -m venv .venv
.\.venv\Scripts\activate
```

On macOS/Linux:
```bash
python3 -m venv .venv
source .venv/bin/activate
```

**3. Install the dependencies**
```bash
pip install -r backend/requirements.txt
```

**Dependencies include:**
- `fastapi==0.115.0`
- `uvicorn[standard]==0.30.6`
- `python-multipart==0.0.9`
- `tensorflow==2.15.1`
- `pillow==10.4.0`
- `numpy==1.26.4`

**4. Start the Backend Server**
```bash
cd backend
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The backend will now be running on `http://localhost:8000/`. The model loads into memory once during startup.

**5. Start the Frontend**

Use a local development server (like the VS Code **Live Server** extension) to serve the frontend files:

1. Open the `frontend` folder in your code editor.
2. Start the local server on `index.html`.
3. Open the app in your browser (typically at `http://127.0.0.1:5500/frontend/index.html`).

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Backend:** FastAPI, Uvicorn, Python `python-multipart`
* **Machine Learning:** TensorFlow / Keras (Conv2D, MaxPooling2D, Dense, Dropout)
* **Image Processing:** Pillow (PIL), NumPy

---

## 📡 API Reference

### `GET /`
- **Description:** Health check endpoint.
- **Response:** Returns a status message and a list of available endpoints.

### `POST /predict/`
- **Description:** Accepts a multipart/form-data image upload.
- **Processing:**
  - Converts the image to grayscale
  - Resizes it to 28×28
  - Normalizes pixel values
- **Response:** JSON containing:
  - `predicted_digit`
  - Maximum confidence score
  - Dictionary of probabilities for all digits (0–9)

Here is the complete `README.md`:

```markdown
# MNIST Digit Recognizer

A full-stack web application that predicts handwritten digits (0-9) using a trained Convolutional Neural Network (CNN). Users can either upload an image of a handwritten digit or draw one directly on the interactive canvas.

## Features

- **Interactive Canvas**: Draw digits directly in the browser with mouse or touch support.
- **Image Upload**: Upload an existing image file to be evaluated.
- **Real-time Prediction**: Displays the predicted digit, the model's confidence score, and a breakdown of probabilities for all digits.
- **RESTful API**: Backend powered by FastAPI for fast model inference.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: FastAPI, Uvicorn, Python `python-multipart`
- **Machine Learning**: TensorFlow/Keras (Conv2D, MaxPooling2D, Dense, and Dropout layers)
- **Image Processing**: Pillow (PIL), NumPy

## Project Structure

```text
MNIST-Digit-Recognizer/
│
├── backend/
│   ├── app.py                 # FastAPI application and routing
│   ├── mnist_cnn_model.keras  # Pre-trained Keras CNN model
│   └── requirements.txt       # Python dependencies
│
└── frontend/
    ├── index.html             # Main UI
    ├── style.css              # Styling and layout
    └── script.js              # Canvas drawing logic and API fetching
```

## Getting Started

Follow these steps in order to run the application locally.

### 1. Clone the Repository

```bash
git clone https://github.com/RisabhPandey/MNIST-Digit-Recognizer.git
cd MNIST-Digit-Recognizer
```

### 2. Install Backend Dependencies

Ensure you have Python installed, then install the required packages:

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

### 3. Start the Backend Server

Navigate to the backend directory and start the Uvicorn server:

```bash
cd backend
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The backend will now be running on [http://localhost:8000/](http://localhost:8000/). The model loads into memory once during startup.

### 4. Start the Frontend

Use a local development server (like the VS Code **Live Server** extension) to serve the frontend files.

1. Open the `frontend` folder in your code editor.
2. Start your local server on `index.html`.
3. The frontend will typically be available at something like [http://127.0.0.1:5500/frontend/index.html](http://127.0.0.1:5500/frontend/index.html) and will connect to the backend.

## API Reference

### `GET /`

- **Description**: Health check endpoint.
- **Response**: Returns a status message and a list of available endpoints.

### `POST /predict/`

- **Description**: Accepts a multipart/form-data file upload (must be an `image/*` type).
- **Processing**:
  - Converts the image to grayscale
  - Resizes it to 28×28
  - Normalizes pixel values for the model
- **Response**: JSON containing:
  - `predicted_digit`
  - Maximum confidence score
  - Dictionary of probabilities for all digits (0–9)
```
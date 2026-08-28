const API_URL = "http://localhost:8000/predict/";  // change later for production

// --- File upload prediction ---
async function predictFromFile() {
    const fileInput = document.getElementById("fileInput");
    if (!fileInput.files[0]) {
        alert("Please select an image first");
        return;
    }
    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    await sendPrediction(formData);
}

// --- Canvas drawing ---
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let drawing = false;

ctx.fillStyle = "white";
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.lineWidth = 18;
ctx.lineCap = "round";
ctx.strokeStyle = "black";

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseout", stopDraw);

// Touch support
canvas.addEventListener("touchstart", (e) => { e.preventDefault(); startDraw(e.touches[0]); });
canvas.addEventListener("touchmove", (e) => { e.preventDefault(); draw(e.touches[0]); });
canvas.addEventListener("touchend", stopDraw);

function startDraw(e) {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(getX(e), getY(e));
}
function draw(e) {
    if (!drawing) return;
    ctx.lineTo(getX(e), getY(e));
    ctx.stroke();
}
function stopDraw() { drawing = false; }
function getX(e) { return (e.clientX - canvas.getBoundingClientRect().left); }
function getY(e) { return (e.clientY - canvas.getBoundingClientRect().top); }

function clearCanvas() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

async function predictFromCanvas() {
    canvas.toBlob(async (blob) => {
        const formData = new FormData();
        formData.append("file", blob, "digit.png");
        await sendPrediction(formData);
    }, "image/png");
}

// --- Common prediction function ---
async function sendPrediction(formData) {
    const resultDiv = document.getElementById("result");
    resultDiv.classList.remove("hidden");
    document.getElementById("digit").textContent = "...";
    document.getElementById("confidence").textContent = "Loading...";

    try {
        const res = await fetch(API_URL, { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) throw new Error(data.detail || "Prediction failed");

        document.getElementById("digit").textContent = data.predicted_digit;
        document.getElementById("confidence").textContent = (data.confidence * 100).toFixed(1) + "%";

        // Optional: show all probabilities
        let probsHtml = "<h3>All probabilities</h3><ul style='text-align:left;display:inline-block'>";
        for (const [digit, prob] of Object.entries(data.probabilities)) {
            probsHtml += `<li>${digit}: ${(prob * 100).toFixed(1)}%</li>`;
        }
        probsHtml += "</ul>";
        document.getElementById("probs").innerHTML = probsHtml;

    } catch (err) {
        alert("Error: " + err.message);
        resultDiv.classList.add("hidden");
    }
}
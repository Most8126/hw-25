let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let img = new Image();
img.src = "img/pexels-kostiantyn-zavhorodnii-637657209-32362636.jpg";
img.onload = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};

let startCoords = { x: 0, y: 0 };
let isDrawing = false;

let filterColor = document.getElementById("filterColor");
let opacityInput = document.getElementById("opacity");

canvas.addEventListener("mousedown", (e) => {
    startCoords.x = e.offsetX;
    startCoords.y = e.offsetY;
    isDrawing = true;
});

canvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;

    let currentX = e.offsetX;
    let currentY = e.offsetY;

    let width = currentX - startCoords.x;
    let height = currentY - startCoords.y;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = parseFloat(opacityInput.value);
    ctx.fillStyle = filterColor.value;
    ctx.fillRect(startCoords.x, startCoords.y, width, height);
    ctx.globalAlpha = 1.0;
});

canvas.addEventListener("mouseup", () => {
    isDrawing = false;
});

document.getElementById("clearBtn").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
});

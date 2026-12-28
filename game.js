"use strict";

const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
const status = document.getElementById("status");

function drawInitialScene() {
  context.fillStyle = "#111827";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = "#334155";
  context.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 48) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, canvas.height);
    context.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 48) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(canvas.width, y);
    context.stroke();
  }

  context.fillStyle = "#eef2ff";
  context.font = "32px Segoe UI, sans-serif";
  context.textAlign = "center";
  context.fillText("Time Switch", canvas.width / 2, canvas.height / 2);
}

drawInitialScene();
status.textContent = "Ready";

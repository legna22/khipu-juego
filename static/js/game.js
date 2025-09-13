let canvas = document.getElementById("game-canvas");
let ctx = canvas.getContext("2d");

let currentLevel = 1;
let currentNumber = 5;

// Ajustar canvas al tamaño disponible
function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  drawGame();
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Dibujar cuerda y nudos
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let startX = 50;
  let ropeY = 50;
  let spacing = 60;

  ctx.strokeStyle = "#663300";
  ctx.lineWidth = 5;

  // Cuerda principal
  ctx.beginPath();
  ctx.moveTo(startX, ropeY);
  ctx.lineTo(startX + currentNumber * spacing, ropeY);
  ctx.stroke();

  // Nudos
  for (let i = 0; i < currentNumber; i++) {
    let x = startX + i * spacing;
    ctx.beginPath();
    ctx.moveTo(x, ropeY);
    ctx.lineTo(x, ropeY + 40);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, ropeY + 50, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#8b4513";
    ctx.fill();
  }
}

// Generar opciones
function loadQuestion() {
  document.getElementById("nivel").innerText = "Nivel " + currentLevel;
  document.getElementById("question-text").innerText = currentNumber + " = ?";
  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  let correct = currentNumber;
  let choices = [correct];
  while (choices.length < 3) {
    let rand = Math.floor(Math.random() * 10) + 1;
    if (!choices.includes(rand)) choices.push(rand);
  }

  // Mezclar opciones
  choices.sort(() => Math.random() - 0.5);

  choices.forEach(num => {
    let btn = document.createElement("button");
    btn.innerText = num;
    btn.onclick = () => checkAnswer(num);
    optionsDiv.appendChild(btn);
  });
}

// Verificar respuesta
function checkAnswer(choice) {
  if (choice === currentNumber) {
    alert("¡Correcto!");
    currentLevel++;
    currentNumber = Math.floor(Math.random() * 9) + 1;
    resizeCanvas();
    loadQuestion();
  } else {
    alert("Intenta de nuevo");
  }
}

// Pausa
document.getElementById("pause-btn").addEventListener("click", () => {
  document.getElementById("pause-menu").classList.remove("hidden");
});

function resumeGame() {
  document.getElementById("pause-menu").classList.add("hidden");
}

function restartLevel() {
  document.getElementById("pause-menu").classList.add("hidden");
  resizeCanvas();
  loadQuestion();
}

function exitGame() {
  alert("Salir al menú principal (por implementar)");
  document.getElementById("pause-menu").classList.add("hidden");
}

// Inicializar
loadQuestion();

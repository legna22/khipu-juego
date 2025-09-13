function pauseGame() {
  document.getElementById("pauseOverlay").style.display = "flex";
}

function resumeGame() {
  document.getElementById("pauseOverlay").style.display = "none";
}

function goMenu() {
  window.location.href = "/"; // vuelve al menú principal
}

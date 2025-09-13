function pauseGame() {
  document.getElementById("pauseOverlay").style.display = "flex";
}

function resumeGame() {
  document.getElementById("pauseOverlay").style.display = "none";
}

function goMenu() {
  window.location.href = "/"; // vuelve al menú principal
}
document.addEventListener("DOMContentLoaded", () => {
  const pauseBtn = document.querySelector(".btn-pause");
  const pauseMenu = document.getElementById("pause-menu");
  const resumeBtn = document.getElementById("resume-btn");

  if (pauseBtn && pauseMenu && resumeBtn) {
    pauseBtn.addEventListener("click", () => {
      pauseMenu.classList.remove("hidden");
    });

    resumeBtn.addEventListener("click", () => {
      pauseMenu.classList.add("hidden");
    });
  }
});

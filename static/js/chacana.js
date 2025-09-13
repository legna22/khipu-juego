document.addEventListener("DOMContentLoaded", () => {
  console.log("Juego Chacana cargado 🎮");

  // Aquí luego conectamos la lógica real de patrones de la chacana
  document.querySelectorAll(".opcion").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Has elegido: " + btn.innerText);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const opciones = document.querySelectorAll(".juego-opcion");
  const btnJugar = document.getElementById("btn-jugar");
  let juegoSeleccionado = null;

  opciones.forEach(opcion => {
    opcion.addEventListener("click", () => {
      // Quitar selección previa
      opciones.forEach(o => o.classList.remove("seleccionado"));
      
      // Marcar nueva selección
      opcion.classList.add("seleccionado");
      juegoSeleccionado = opcion.getAttribute("data-juego");

      // Habilitar botón jugar
      btnJugar.disabled = false;
    });
  });

  btnJugar.addEventListener("click", () => {
    if (juegoSeleccionado) {
      window.location.href = `/${juegoSeleccionado}`;
    }
  });
});

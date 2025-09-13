// Redirigir a juegos
function goToGame(id) {
  if (id === 1) {
    window.location.href = "/juego";
  } else {
    alert("Juego aún en desarrollo");
  }
}

// Redirigir a perfil
function goToProfile() {
  window.location.href = "/perfil";
}

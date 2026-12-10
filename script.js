const btnDia = document.querySelector(".dia");
const btnNoche = document.querySelector(".noche");

// Esto sirve especificamente para verificar si esta el modo nocturno activo, porque entre pantallas no se guarda
if (localStorage.getItem("modoNocturno") === "true") {
  document.body.classList.add("modo-nocturno");
}

if (btnNoche) {
  btnNoche.addEventListener("click", () => {
    document.body.classList.add("modo-nocturno");
    localStorage.setItem("modoNocturno", "true");
  });
}

if (btnDia) {
  btnDia.addEventListener("click", () => {
    document.body.classList.remove("modo-nocturno");
    localStorage.setItem("modoNocturno", "false");
  });
}

window.onload = function () {
  cargando = document.getElementById("cargando");

  setTimeout(function () {
    cargando.style.display = "none";
  }, 4000);
};

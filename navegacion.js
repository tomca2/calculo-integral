
document.addEventListener("DOMContentLoaded", function () {

  const enlaces = document.querySelectorAll("#menu-principal a");
  const secciones = document.querySelectorAll(".vista-contenido");

  enlaces.forEach(function (enlace) {

    enlace.addEventListener("click", function (evento) {
      evento.preventDefault();

      const destino = enlace.getAttribute("href").substring(1);

      secciones.forEach(function (seccion) {
        seccion.style.display = "none";
      });

      const seccionActiva = document.getElementById(destino);

      if (seccionActiva) {
        seccionActiva.style.display = "block";
      }

      enlaces.forEach(function (item) {
        item.classList.remove("activo");
      });

      enlace.classList.add("activo");
    });

  });

});

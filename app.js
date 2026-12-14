const formulario = document.getElementById("formulario");
const campo = document.getElementById("nota");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");
const botonDeshacer = document.getElementById("deshacer");
const contador = document.getElementById("contador");

let ultimaEliminada = null;

function mostrarMensaje(texto, conDeshacer) {
  mensaje.textContent = texto;
  botonDeshacer.hidden = !conDeshacer;
}

function actualizarContador() {
  contador.textContent = lista.children.length;
}

function crearNota(texto) {
  const item = document.createElement("li");
  const parrafo = document.createElement("span");
  parrafo.textContent = texto;

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.className = "boton-eliminar";
  botonEliminar.textContent = "Eliminar";
  botonEliminar.setAttribute("aria-label", "Eliminar nota: " + texto);

  botonEliminar.addEventListener("click", function () {
    ultimaEliminada = { item: item, siguiente: item.nextSibling };
    item.remove();
    actualizarContador();
    mostrarMensaje("Nota eliminada.", true);
    botonDeshacer.focus();
  });

  item.appendChild(parrafo);
  item.appendChild(botonEliminar);
  return item;
}

campo.addEventListener("input", function () {
  botonAgregar.disabled = campo.value.trim() === "";
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = campo.value.trim();
  if (texto === "") {
    return;
  }
  lista.appendChild(crearNota(texto));
  actualizarContador();
  mostrarMensaje("Nota agregada.", false);
  campo.value = "";
  botonAgregar.disabled = true;
  campo.focus();
});

botonDeshacer.addEventListener("click", function () {
  if (ultimaEliminada) {
    lista.insertBefore(ultimaEliminada.item, ultimaEliminada.siguiente);
    ultimaEliminada = null;
    actualizarContador();
    mostrarMensaje("Nota recuperada.", false);
    campo.focus();
  }
});
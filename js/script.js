// Array con los destinos turísticos disponibles
var destinos = [
  {
    id: 1,
    nombre: "Bariloche",
    icono: "🏔️",
    descripcion: "Montañas, lagos y chocolate. Ideal para los amantes de la naturaleza.",
    precioPorDia: 45000,
    tieneExcursion: true
  },
  {
    id: 2,
    nombre: "Cataratas del Iguazú",
    icono: "🌊",
    descripcion: "Una de las maravillas naturales del mundo, rodeada de selva misionera.",
    precioPorDia: 38000,
    tieneExcursion: true
  },
  {
    id: 3,
    nombre: "Mendoza",
    icono: "🍇",
    descripcion: "Bodegas, montañas y los mejores vinos del país.",
    precioPorDia: 40000,
    tieneExcursion: true
  },
  {
    id: 4,
    nombre: "Salta",
    icono: "🏜️",
    descripcion: "Paisajes del norte argentino, quebradas y cerros de colores.",
    precioPorDia: 35000,
    tieneExcursion: true
  },
  {
    id: 5,
    nombre: "Mar del Plata",
    icono: "🏖️",
    descripcion: "Playa, sol y descanso frente al mar.",
    precioPorDia: 30000,
    tieneExcursion: false
  }
];

// ============ FUNCIONES PARA MOSTRAR DESTINOS ============

function buscarDestinoPorId(id) {
  for (var i = 0; i < destinos.length; i++) {
    if (destinos[i].id === id) {
      return destinos[i];
    }
  }
  return null;
}

function crearTarjetaDestino(destino) {
  var tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-destino";
  tarjeta.setAttribute("data-id", destino.id);

  var html = "";
  html += '<div class="tarjeta-destino-icono">' + destino.icono + "</div>";
  html += '<div class="tarjeta-destino-cuerpo">';
  html += "<h3>" + destino.nombre + "</h3>";
  html += '<p class="tarjeta-destino-precio">$' + destino.precioPorDia.toLocaleString("es-AR") + " por día, por persona</p>";
  html += '<p class="tarjeta-destino-detalle">' + destino.descripcion + "</p>";
  html += '<div class="tarjeta-destino-botones">';
  html += '<button type="button" class="btn btn-outline-primary btn-sm btn-ver-mas">Ver más</button>';
  html += '<button type="button" class="btn btn-warning btn-sm btn-reservar-destino">Reservar</button>';
  html += "</div>";
  html += "</div>";

  tarjeta.innerHTML = html;

  // Evento de mouse: resaltar la tarjeta al pasar por encima
  tarjeta.addEventListener("mouseenter", function () {
    tarjeta.classList.add("tarjeta-destino-hover");
  });
  tarjeta.addEventListener("mouseleave", function () {
    tarjeta.classList.remove("tarjeta-destino-hover");
  });

  // Botón "Ver más": muestra u oculta la descripción del destino
  var botonVerMas = tarjeta.querySelector(".btn-ver-mas");
  var detalle = tarjeta.querySelector(".tarjeta-destino-detalle");
  botonVerMas.addEventListener("click", function () {
    if (detalle.style.display === "block") {
      detalle.style.display = "none";
      botonVerMas.textContent = "Ver más";
    } else {
      detalle.style.display = "block";
      botonVerMas.textContent = "Ver menos";
    }
  });

  // Botón "Reservar": guarda el destino elegido y lleva a la página de reserva
  var botonReservar = tarjeta.querySelector(".btn-reservar-destino");
  botonReservar.addEventListener("click", function () {
    sessionStorage.setItem("destinoSeleccionado", destino.id);
    window.location.href = "reserva.html";
  });

  return tarjeta;
}

function mostrarDestinos(idContenedor, cantidad) {
  var contenedor = document.getElementById(idContenedor);
  if (!contenedor) {
    return;
  }

  var listaAMostrar = destinos;
  if (cantidad) {
    listaAMostrar = destinos.slice(0, cantidad);
  }

  for (var i = 0; i < listaAMostrar.length; i++) {
    var tarjeta = crearTarjetaDestino(listaAMostrar[i]);
    contenedor.appendChild(tarjeta);
  }
}

// ============ FUNCIONES DE VALIDACIÓN ============

function validarNombre(valor) {
  var regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return valor.trim().length > 0 && regexNombre.test(valor.trim());
}

function validarEmail(valor) {
  var regexEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  return regexEmail.test(valor.trim());
}

function validarNumeroPositivo(valor) {
  var numero = Number(valor);
  return !isNaN(numero) && numero > 0;
}

function mostrarError(idSpanError, mensaje) {
  var spanError = document.getElementById(idSpanError);
  if (spanError) {
    spanError.textContent = mensaje;
  }
}

function limpiarError(idSpanError) {
  mostrarError(idSpanError, "");
}

// ============ PÁGINA RESERVA ============

function llenarSelectDestinos() {
  var select = document.getElementById("destino");
  if (!select) {
    return;
  }

  for (var i = 0; i < destinos.length; i++) {
    var opcion = document.createElement("option");
    opcion.value = destinos[i].id;
    opcion.textContent = destinos[i].nombre;
    select.appendChild(opcion);
  }
}

function actualizarExcursionDisponible() {
  var select = document.getElementById("destino");
  var checkExcursion = document.getElementById("incluyeExcursion");
  if (!select || !checkExcursion) {
    return;
  }

  var destino = buscarDestinoPorId(Number(select.value));

  if (destino && destino.tieneExcursion) {
    checkExcursion.disabled = false;
  } else {
    checkExcursion.checked = false;
    checkExcursion.disabled = true;
  }
}

function actualizarPrecioPorDia() {
  var select = document.getElementById("destino");
  var spanPrecio = document.getElementById("precioPorDia");
  if (!select || !spanPrecio) {
    return;
  }

  var destino = buscarDestinoPorId(Number(select.value));
  if (destino) {
    spanPrecio.textContent = "$" + destino.precioPorDia.toLocaleString("es-AR");
  } else {
    spanPrecio.textContent = "$0";
  }
}

function calcularTotalReserva() {
  var select = document.getElementById("destino");
  var inputPersonas = document.getElementById("cantidadPersonas");
  var inputDias = document.getElementById("cantidadDias");
  var checkExcursion = document.getElementById("incluyeExcursion");
  var spanTotal = document.getElementById("totalEstimado");

  if (!select || !inputPersonas || !inputDias || !spanTotal) {
    return 0;
  }

  var destino = buscarDestinoPorId(Number(select.value));
  var personas = Number(inputPersonas.value);
  var dias = Number(inputDias.value);

  if (!destino || isNaN(personas) || isNaN(dias) || personas <= 0 || dias <= 0) {
    spanTotal.textContent = "$0";
    return 0;
  }

  var total = destino.precioPorDia * dias * personas;

  if (checkExcursion && checkExcursion.checked) {
    total += 8000 * personas;
  }

  spanTotal.textContent = "$" + total.toLocaleString("es-AR");
  return total;
}

function guardarReserva(reserva) {
  localStorage.setItem("ultimaReserva", JSON.stringify(reserva));
}

function mostrarUltimaReserva() {
  var contenedor = document.getElementById("ultimaReserva");
  if (!contenedor) {
    return;
  }

  var datosGuardados = localStorage.getItem("ultimaReserva");
  if (!datosGuardados) {
    contenedor.innerHTML = "";
    return;
  }

  var reserva = JSON.parse(datosGuardados);

  var html = "";
  html += '<div class="reserva-guardada">';
  html += "<h3>Tu última reserva</h3>";
  html += "<p><strong>Nombre:</strong> " + reserva.nombre + "</p>";
  html += "<p><strong>Destino:</strong> " + reserva.destino + "</p>";
  html += "<p><strong>Personas:</strong> " + reserva.personas + "</p>";
  html += "<p><strong>Días:</strong> " + reserva.dias + "</p>";
  html += "<p><strong>Total:</strong> $" + reserva.total.toLocaleString("es-AR") + "</p>";
  html += "</div>";

  contenedor.innerHTML = html;
}

function validarFormularioReserva() {
  var inputNombre = document.getElementById("nombre");
  var inputEmail = document.getElementById("email");
  var selectDestino = document.getElementById("destino");
  var inputPersonas = document.getElementById("cantidadPersonas");
  var inputDias = document.getElementById("cantidadDias");

  var formularioValido = true;

  if (!validarNombre(inputNombre.value)) {
    mostrarError("errorNombre", "Ingrese un nombre válido (solo letras y espacios).");
    formularioValido = false;
  } else {
    limpiarError("errorNombre");
  }

  if (!validarEmail(inputEmail.value)) {
    mostrarError("errorEmail", "Ingrese un email válido. Ej: nombre@correo.com");
    formularioValido = false;
  } else {
    limpiarError("errorEmail");
  }

  if (selectDestino.value === "") {
    mostrarError("errorDestino", "Debe seleccionar un destino.");
    formularioValido = false;
  } else {
    limpiarError("errorDestino");
  }

  if (!validarNumeroPositivo(inputPersonas.value)) {
    mostrarError("errorPersonas", "Ingrese una cantidad de personas mayor a 0.");
    formularioValido = false;
  } else {
    limpiarError("errorPersonas");
  }

  if (!validarNumeroPositivo(inputDias.value)) {
    mostrarError("errorDias", "Ingrese una cantidad de días mayor a 0.");
    formularioValido = false;
  } else {
    limpiarError("errorDias");
  }

  return formularioValido;
}

function manejarSubmitReserva(evento) {
  evento.preventDefault();

  document.getElementById("mensajeConfirmacion").textContent = "";

  if (!validarFormularioReserva()) {
    return;
  }

  var inputNombre = document.getElementById("nombre");
  var inputEmail = document.getElementById("email");
  var selectDestino = document.getElementById("destino");
  var inputPersonas = document.getElementById("cantidadPersonas");
  var inputDias = document.getElementById("cantidadDias");
  var checkExcursion = document.getElementById("incluyeExcursion");

  var destino = buscarDestinoPorId(Number(selectDestino.value));
  var total = calcularTotalReserva();

  var reserva = {
    nombre: inputNombre.value.trim(),
    email: inputEmail.value.trim(),
    destino: destino.nombre,
    personas: Number(inputPersonas.value),
    dias: Number(inputDias.value),
    excursion: checkExcursion.checked,
    total: total,
    fecha: new Date().toLocaleDateString("es-AR")
  };

  guardarReserva(reserva);
  mostrarUltimaReserva();

  document.getElementById("mensajeConfirmacion").textContent = "¡Reserva confirmada con éxito! Guardamos tus datos.";
}

function precargarDestinoSeleccionado() {
  var idGuardado = sessionStorage.getItem("destinoSeleccionado");
  var select = document.getElementById("destino");

  if (idGuardado && select) {
    select.value = idGuardado;
    sessionStorage.removeItem("destinoSeleccionado");
  }
}

function inicializarPaginaReserva() {
  var formulario = document.getElementById("formReserva");
  if (!formulario) {
    return;
  }

  llenarSelectDestinos();
  precargarDestinoSeleccionado();
  actualizarExcursionDisponible();
  actualizarPrecioPorDia();
  calcularTotalReserva();
  mostrarUltimaReserva();

  var selectDestino = document.getElementById("destino");
  var inputPersonas = document.getElementById("cantidadPersonas");
  var inputDias = document.getElementById("cantidadDias");
  var checkExcursion = document.getElementById("incluyeExcursion");

  selectDestino.addEventListener("change", function () {
    actualizarExcursionDisponible();
    actualizarPrecioPorDia();
    calcularTotalReserva();
  });

  inputPersonas.addEventListener("input", calcularTotalReserva);
  inputDias.addEventListener("input", calcularTotalReserva);
  checkExcursion.addEventListener("change", calcularTotalReserva);

  // Validación en tiempo real mientras el usuario escribe (evento de teclado)
  document.getElementById("nombre").addEventListener("keyup", function () {
    if (validarNombre(this.value)) {
      limpiarError("errorNombre");
    }
  });
  document.getElementById("email").addEventListener("keyup", function () {
    if (validarEmail(this.value)) {
      limpiarError("errorEmail");
    }
  });

  formulario.addEventListener("submit", manejarSubmitReserva);
}

// ============ PÁGINA CONTACTO ============

function manejarSubmitContacto(evento) {
  evento.preventDefault();

  var inputNombre = document.getElementById("nombreContacto");
  var inputEmail = document.getElementById("emailContacto");
  var inputMensaje = document.getElementById("mensajeContacto");

  document.getElementById("mensajeEnviado").textContent = "";

  var formularioValido = true;

  if (!validarNombre(inputNombre.value)) {
    mostrarError("errorNombreContacto", "Ingrese un nombre válido (solo letras y espacios).");
    formularioValido = false;
  } else {
    limpiarError("errorNombreContacto");
  }

  if (!validarEmail(inputEmail.value)) {
    mostrarError("errorEmailContacto", "Ingrese un email válido. Ej: nombre@correo.com");
    formularioValido = false;
  } else {
    limpiarError("errorEmailContacto");
  }

  if (inputMensaje.value.trim().length === 0) {
    mostrarError("errorMensajeContacto", "Escriba su consulta antes de enviar.");
    formularioValido = false;
  } else {
    limpiarError("errorMensajeContacto");
  }

  if (!formularioValido) {
    return;
  }

  document.getElementById("mensajeEnviado").textContent = "¡Gracias " + inputNombre.value.trim() + "! Recibimos tu mensaje.";
  document.getElementById("formContacto").reset();
}

function inicializarPaginaContacto() {
  var formulario = document.getElementById("formContacto");
  if (!formulario) {
    return;
  }
  formulario.addEventListener("submit", manejarSubmitContacto);
}

// ============ INICIO DE TODO EL SITIO ============

document.addEventListener("DOMContentLoaded", function () {
  mostrarDestinos("contenedorDestacados", 3);
  mostrarDestinos("contenedorDestinos");
  inicializarPaginaReserva();
  inicializarPaginaContacto();
});

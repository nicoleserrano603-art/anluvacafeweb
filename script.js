// ==========================
// MENÚ HAMBURGUESA
// ==========================

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');

  // Cambia el ícono ☰ <-> ✕ para que se sienta interactivo
  menuToggle.textContent = nav.classList.contains('active') ? '✕' : '☰';
});

// Bonus: cierra el menú automáticamente al hacer clic en un link
// (útil en celulares, para que no se quede el menú abierto tapando la sección)
document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    menuToggle.textContent = '☰';
  });
});

// ==========================
// ANIMACIONES AL HACER SCROLL
// ==========================

const elementosAnimados = document.querySelectorAll('.fade-in');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target); // ya apareció, no hace falta seguir observando
    }
  });
}, {
  threshold: 0.15 // se activa cuando el 15% del elemento es visible
});

elementosAnimados.forEach(el => observador.observe(el));

// ==========================
// BOTONES "SABER MÁS" DE MÉTODOS
// ==========================

document.querySelectorAll('.boton-metodo').forEach(boton => {
  boton.addEventListener('click', () => {
    const infoExtra = boton.previousElementSibling; // el <p class="info-extra">
    infoExtra.classList.toggle('mostrar');

    boton.textContent = infoExtra.classList.contains('mostrar')
      ? 'Ver menos'
      : 'Saber más';
  });
});

// ==========================
// FORMULARIO DE CONTACTO
// ==========================

const form = document.getElementById('formContacto');
const btnWhatsApp = document.getElementById('btnWhatsApp');
const mensajeEnvio = document.getElementById('mensajeEnvio');

const campoNombre = document.getElementById('nombre');
const campoCorreo = document.getElementById('correo');
const campoTelefono = document.getElementById('telefono');
const campoMensaje = document.getElementById('mensaje');

const errorNombre = document.getElementById('errorNombre');
const errorCorreo = document.getElementById('errorCorreo');
const errorTelefono = document.getElementById('errorTelefono');
const errorMensaje = document.getElementById('errorMensaje');

// Marca un campo como válido o inválido, mostrando/ocultando su mensaje de error
function marcarCampo(campo, spanError, esValido, textoError) {
  if (esValido) {
    campo.classList.remove('invalido');
    campo.classList.add('valido');
    spanError.textContent = '';
  } else {
    campo.classList.remove('valido');
    campo.classList.add('invalido');
    spanError.textContent = textoError;
  }
  return esValido;
}

function validarNombre() {
  const valor = campoNombre.value.trim();
  return marcarCampo(campoNombre, errorNombre, valor.length >= 2, 'Escribe tu nombre completo.');
}

function validarCorreo() {
  const valor = campoCorreo.value.trim();
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return marcarCampo(campoCorreo, errorCorreo, regexCorreo.test(valor), 'Ingresa un correo válido (ej: nombre@correo.com).');
}

function validarTelefono() {
  const valor = campoTelefono.value.trim();
  // El teléfono es opcional: solo se valida si el usuario escribió algo
  if (valor === '') {
    campoTelefono.classList.remove('invalido', 'valido');
    errorTelefono.textContent = '';
    return true;
  }
  const soloNumeros = valor.replace(/\D/g, '');
  return marcarCampo(campoTelefono, errorTelefono, soloNumeros.length >= 7, 'Ingresa un número de teléfono válido.');
}

function validarMensaje() {
  const valor = campoMensaje.value.trim();
  return marcarCampo(campoMensaje, errorMensaje, valor.length >= 10, 'Cuéntanos un poco más (mínimo 10 caracteres).');
}

// Validar mientras el usuario escribe (después de su primer intento) y al salir del campo
campoNombre.addEventListener('input', () => { if (campoNombre.classList.contains('invalido')) validarNombre(); });
campoNombre.addEventListener('blur', validarNombre);

campoCorreo.addEventListener('input', () => { if (campoCorreo.classList.contains('invalido')) validarCorreo(); });
campoCorreo.addEventListener('blur', validarCorreo);

campoTelefono.addEventListener('input', () => { if (campoTelefono.classList.contains('invalido')) validarTelefono(); });
campoTelefono.addEventListener('blur', validarTelefono);

campoMensaje.addEventListener('input', () => { if (campoMensaje.classList.contains('invalido')) validarMensaje(); });
campoMensaje.addEventListener('blur', validarMensaje);

function validarFormularioCompleto() {
  // Ejecutamos las 4 validaciones (sin cortocircuito) para que TODOS los
  // campos con error queden marcados, no solo el primero
  const nombreOk = validarNombre();
  const correoOk = validarCorreo();
  const telefonoOk = validarTelefono();
  const mensajeOk = validarMensaje();
  return nombreOk && correoOk && telefonoOk && mensajeOk;
}

// Botón "Enviar por WhatsApp": arma el mensaje con los datos y abre WhatsApp
btnWhatsApp.addEventListener('click', () => {
  if (!validarFormularioCompleto()) {
    mensajeEnvio.textContent = 'Revisa los campos marcados en rojo antes de continuar.';
    mensajeEnvio.style.color = '#c62828';
    return;
  }

  const nombre = campoNombre.value.trim();
  const correo = campoCorreo.value.trim();
  const telefono = campoTelefono.value.trim();
  const mensaje = campoMensaje.value.trim();

  const texto =
    `Hola ANLUVA, soy ${nombre}.%0A` +
    (correo ? `Correo: ${correo}%0A` : '') +
    (telefono ? `Teléfono: ${telefono}%0A` : '') +
    `Mensaje: ${mensaje}`;

  // 👉 Reemplaza este número por el número real de WhatsApp del negocio
  const numeroWhatsApp = '573153060736';

  window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank');
});

// Envío por correo (Formspree): mostramos un mensajito de confirmación
// sin recargar la página
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validarFormularioCompleto()) {
    mensajeEnvio.textContent = 'Revisa los campos marcados en rojo antes de enviar.';
    mensajeEnvio.style.color = '#c62828';
    return;
  }

  const datos = new FormData(form);

  try {
    const respuesta = await fetch(form.action, {
      method: 'POST',
      body: datos,
      headers: { 'Accept': 'application/json' }
    });

    if (respuesta.ok) {
      mensajeEnvio.textContent = '¡Gracias! Tu mensaje fue enviado correctamente.';
      mensajeEnvio.style.color = '#2e7d32';
      form.reset();
      [campoNombre, campoCorreo, campoTelefono, campoMensaje].forEach(campo => {
        campo.classList.remove('valido', 'invalido');
      });
    } else {
      mensajeEnvio.textContent = 'Hubo un problema al enviar. Intenta de nuevo o usa WhatsApp.';
      mensajeEnvio.style.color = '#c62828';
    }
  } catch (error) {
    mensajeEnvio.textContent = 'Hubo un problema al enviar. Intenta de nuevo o usa WhatsApp.';
    mensajeEnvio.style.color = '#c62828';
  }
});
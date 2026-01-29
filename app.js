console.log("JS cargado ✅");

const btnSaludo = document.getElementById("btnSaludo");
const saludo = document.getElementById("saludo");

if (btnSaludo) {
  btnSaludo.addEventListener("click", function () {
    saludo.classList.remove("oculto");
  });
}

const btnTema = document.getElementById("btnTema");

if (btnTema) {
  btnTema.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      btnTema.textContent = "Tema claro";
    } else {
      btnTema.textContent = "Cambiar tema";
    }
  });
} else {
  console.log("❌ No existe el botón btnTema");
}

const btnContar = document.getElementById("btnContar");
const contador = document.getElementById("contador");
let clicks = 0;

if (btnContar && contador) {
  btnContar.addEventListener("click", function () {
    clicks = clicks + 1;
    contador.textContent = "Has hecho clic " + clicks + " veces";

    if (clicks === 5) {
      contador.textContent = "¡Gracias! Llegaste a 5 clics 🙌";
    }
  });
}

const form = document.getElementById("formContacto");
const estado = document.getElementById("estado");

if (form && estado) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensajeForm = document.getElementById("mensajeForm").value.trim();

    if (nombre.length < 2) {
      estado.textContent = "❌ Escribe tu nombre (mínimo 2 letras).";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      estado.textContent = "❌ Escribe un email válido.";
      return;
    }

    if (mensajeForm.length < 10) {
      estado.textContent = "❌ El mensaje debe tener al menos 10 caracteres.";
      return;
    }

    estado.textContent = "✅ ¡Mensaje listo! (Simulación: no envía correo real)";
    form.reset();
  });
}

// Muestra el año actual en el pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// Configura aquí tu número de WhatsApp (código de país + número, sin +, espacios ni guiones).
// Ejemplo México: "5218112345678"  |  Ejemplo España: "34612345678"
// Ejemplo Colombia: "573001234567"  |  Ejemplo EE.UU.: "15551234567"
const WHATSAPP_NUMBER = "525633542579";

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !mensaje) {
    status.style.color = "#c0392b";
    status.textContent = "Por favor, completa tu nombre y mensaje.";
    return;
  }

  // Limpia el número (deja solo dígitos) por si se escribe con +, espacios o guiones
  const numero = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!numero || numero === "TUNUMEROAQUI") {
    status.style.color = "#c0392b";
    status.textContent = "Falta configurar el número de WhatsApp en script.js (línea WHATSAPP_NUMBER).";
    return;
  }

  const texto =
    `Hola Nutrikare, mi nombre es ${nombre}.` +
    (telefono ? `\nMi teléfono: ${telefono}` : "") +
    `\n\nMensaje:\n${mensaje}`;

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");

  status.style.color = "#2f7a3a";
  status.textContent = "Se abrió WhatsApp con tu mensaje. Solo presiona Enviar para confirmarlo.";
  form.reset();
});

// --- Calculadora IMC ---
const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");
const btnCalcular = document.getElementById("btn-calcular");
const imcValor = document.getElementById("imc-valor");
const imcCategoria = document.getElementById("imc-categoria");
const imcNota = document.getElementById("imc-nota");
const imcFilas = document.querySelectorAll("#imc-tabla-body tr");

const categoriasIMC = [
  { min: 0, max: 18.5, nombre: "Bajo peso", nota: "Consulta a un profesional para mejorar tu nutrición de forma segura.", color: "#2f6fb0" },
  { min: 18.5, max: 25, nombre: "Peso normal", nota: "Tu peso se encuentra dentro del rango saludable. ¡Sigue así!", color: "#3a7a33" },
  { min: 25, max: 30, nombre: "Sobrepeso", nota: "Pequeños cambios en alimentación y actividad pueden ayudarte mucho.", color: "#b07a10" },
  { min: 30, max: 35, nombre: "Obesidad (grado I)", nota: "Te recomendamos buscar acompañamiento nutricional personalizado.", color: "#d0622a" },
  { min: 35, max: Infinity, nombre: "Obesidad (grado II+)", nota: "Busca orientación profesional para un plan seguro y gradual.", color: "#c0392b" }
];

function calcularIMC() {
  const peso = parseFloat(pesoInput.value);
  const alturaCm = parseFloat(alturaInput.value);

  if (!peso || !alturaCm || peso <= 0 || alturaCm <= 0) {
    imcValor.textContent = "--";
    imcCategoria.textContent = "Datos incompletos";
    imcCategoria.style.color = "#c0392b";
    imcNota.textContent = "Ingresa un peso y una estatura válidos para calcular tu IMC.";
    imcFilas.forEach((fila) => fila.classList.remove("active-row"));
    return;
  }

  const alturaM = alturaCm / 100;
  const imc = peso / (alturaM * alturaM);
  const imcRedondeado = imc.toFixed(1);

  const categoria = categoriasIMC.find((c) => imc >= c.min && imc < c.max) || categoriasIMC[categoriasIMC.length - 1];

  imcValor.textContent = imcRedondeado;
  imcCategoria.textContent = categoria.nombre;
  imcCategoria.style.color = categoria.color;
  imcNota.textContent = categoria.nota;

  imcFilas.forEach((fila) => {
    const min = parseFloat(fila.dataset.min);
    const max = parseFloat(fila.dataset.max);
    const activa = imc >= min && imc < max;
    fila.classList.toggle("active-row", activa);
  });
}

// Calcular al hacer clic
btnCalcular.addEventListener("click", calcularIMC);

// Calcular en tiempo real al escribir/cambiar valores
pesoInput.addEventListener("input", calcularIMC);
alturaInput.addEventListener("input", calcularIMC);

// Calcular al cargar la página con los valores de ejemplo
calcularIMC();

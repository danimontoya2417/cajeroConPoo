import { getUsuarioActivo } from "../variables.js";

export function consultarMovimientos() {
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");

  if (!salida) {
    console.error(" No se encontró el div con id='salida'");
    return;
  }

  // Validar sesión
  if (!usuarioActivo) {
    salida.innerHTML = "<p style='color:red;'>No hay ningún usuario activo. Inicia sesión primero.</p>";
    return;
  }

  // Validar si existen movimientos
  if (!usuarioActivo.movimientos || usuarioActivo.movimientos.length === 0) {
    salida.innerHTML = "<p>No hay movimientos registrados.</p>";
    return;
  }

  // Construir historial en HTML
  let historial = "<h3>Historial de movimientos:</h3><ul>";
  usuarioActivo.movimientos.forEach((mov, index) => {
    historial += `<li>
      <strong>${index + 1}.</strong> ${mov.tipo} 
      - Monto: $${mov.monto} 
      ${mov.destino ? `a: ${mov.destino}` : ""} 
      ${mov.origen ? `de: ${mov.origen}` : ""} 
      <br><small>${mov.fecha}</small>
    </li>`;
  });
  historial += "</ul>";

  salida.innerHTML = historial;
}

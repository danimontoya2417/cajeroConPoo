import { getUsuarioActivo, fecha } from "../variables.js";

export function consignar() {
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");
  const formConsignar = document.getElementById("form-consignar");
  const inputMonto = document.getElementById("monto-consignar");

  // validar usuario
  if (!usuarioActivo) {
    salida.innerHTML = "<p style='color:red;'>No hay ningún usuario activo. Inicia sesión primero.</p>";
    return;
  }

  // mostrar formulario
  formConsignar.style.display = "block";

  // confirmar consignación
  document.getElementById("btn-confirmar-consignar").onclick = () => {
    let monto = parseFloat(inputMonto.value);

    if (isNaN(monto) || monto <= 0) {
      salida.innerHTML = "<p style='color:red;'>Monto inválido.</p>";
      return;
    }

    // actualizar saldo
    usuarioActivo.saldo += monto;

    // registrar movimiento
    usuarioActivo.movimientos.push({
      tipo: "consignación",
      monto: monto,
      fecha: fecha()
    });

    // mostrar resultado
    salida.innerHTML = `
      <h3>Consignación exitosa</h3>
      <p>Has consignado: <strong>$${monto}</strong></p>
      <p>Tu nuevo saldo es: <strong>$${usuarioActivo.saldo}</strong></p>`;

    // limpiar y ocultar formulario
    inputMonto.value = "";
    formConsignar.style.display = "none";
  };

  // cancelar consignación
  document.getElementById("btn-cancelar-consignar").onclick = () => {
    inputMonto.value = "";
    formConsignar.style.display = "none";
  };
}

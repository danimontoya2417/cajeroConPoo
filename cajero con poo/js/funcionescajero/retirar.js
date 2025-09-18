import { getUsuarioActivo, fecha } from "../variables.js";

export function retirar() {
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");
  const formRetiro = document.getElementById("form-retiro");
  const inputMonto = document.getElementById("monto-retiro");

  // validar usuario activo
  if (!usuarioActivo) {
    salida.innerHTML = "<p style='color:red;'>No hay ningún usuario activo. Inicia sesión primero.</p>";
    return;
  }

  // mostrar el formulario de retiro
  formRetiro.style.display = "block";

  // botón confirmar retiro
  document.getElementById("btn-confirmar-retiro").onclick = () => {
    let monto = parseFloat(inputMonto.value);

    if (!isNaN(monto) && monto > 0 && monto <= usuarioActivo.saldo) {
      usuarioActivo.saldo -= monto;

      usuarioActivo.movimientos.push({
        tipo: "retiro",
        monto: monto,
        fecha: fecha()
      });

      salida.innerHTML = `
        <p style="color:green;">Retiro exitoso</p>
        <p>Monto retirado: <strong>$${monto}</strong></p>
        <p>Nuevo saldo: <strong>$${usuarioActivo.saldo}</strong></p>
      `;

      // limpiar y ocultar formulario
      inputMonto.value = "";
      formRetiro.style.display = "none";
    } else {
      salida.innerHTML = "<p style='color:red;'>Monto inválido o saldo insuficiente.</p>";
    }
  };

  // botón cancelar retiro
  document.getElementById("btn-cancelar-retiro").onclick = () => {
    inputMonto.value = "";
    formRetiro.style.display = "none";
  };
}

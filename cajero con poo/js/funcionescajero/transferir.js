import { getUsuarioActivo, usuarios, fecha } from "../variables.js";

export function transferir() {
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");
  const formTransferir = document.getElementById("form-transferir");
  const inputUsuario = document.getElementById("usuario-destino");
  const inputMonto = document.getElementById("monto-transferir");

  // validar usuario
  if (!usuarioActivo) {
    salida.innerHTML = "<p style='color:red;'> No hay ningún usuario activo. Inicia sesión primero.</p>";
    return;
  }

  // mostrar formulario
  formTransferir.style.display = "block";

  // confirmar transferencia
  document.getElementById("btn-confirmar-transferir").onclick = () => {
    const destinoNombre = inputUsuario.value.trim();
    const monto = parseFloat(inputMonto.value);

    // validar usuario destino
    let destino = usuarios.find(u => u.usuario === destinoNombre);
    if (!destino) {
      salida.innerHTML = `<p style='color:red;'> El usuario <strong>${destinoNombre}</strong> no existe.</p>`;
      return;
    }
    if (destino.usuario === usuarioActivo.usuario) {
      salida.innerHTML = "<p style='color:red;'> No puedes transferirte a ti mismo.</p>";
      return;
    }

    // validar monto
    if (isNaN(monto) || monto <= 0) {
      salida.innerHTML = "<p style='color:red;'>Monto inválido.</p>";
      return;
    }
    if (monto > usuarioActivo.saldo) {
      salida.innerHTML = "<p style='color:red;'>Saldo insuficiente.</p>";
      return;
    }

    // realizar transferencia
    usuarioActivo.saldo -= monto;
    destino.saldo += monto;

    // registrar movimientos
    usuarioActivo.movimientos.push({
      tipo: "transferencia enviada",
      monto: monto,
      destino: destino.usuario,
      fecha: fecha()
    });

    destino.movimientos.push({
      tipo: "transferencia recibida",
      monto: monto,
      origen: usuarioActivo.usuario,
      fecha: fecha()
    });

    // mostrar resultado
    salida.innerHTML = `
      <h3 style="color:green;">Transferencia exitosa</h3>
      <p>Has transferido <strong>$${monto}</strong> a <strong>${destino.usuario}</strong></p>
      <p>Tu nuevo saldo es: <strong>$${usuarioActivo.saldo}</strong></p>`;

    // limpiar y ocultar formulario
    inputUsuario.value = "";
    inputMonto.value = "";
    formTransferir.style.display = "none";
  };

  // cancelar transferencia
  document.getElementById("btn-cancelar-transferir").onclick = () => {
    inputUsuario.value = "";
    inputMonto.value = "";
    formTransferir.style.display = "none";
  };
}

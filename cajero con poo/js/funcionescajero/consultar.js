import { getUsuarioActivo, usuarios, fecha } from "../variables.js"; 

export function consultarSaldo() {

  console.log("se llamo");
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");

  if (!usuarioActivo) {
    salida.innerHTML = "<p>no hay ningun usuario activo. inicia sesion primero.</p>";
    return;
  }

  salida.innerHTML = `<p>Saldo actual: <strong>$${usuarioActivo.saldo}</strong></p>`;
}
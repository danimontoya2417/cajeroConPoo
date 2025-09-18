import { consultarSaldo } from "../funcionescajero/consultar.js";
import { consignar } from "../funcionescajero/consignar.js";
import { retirar } from "../funcionescajero/retirar.js";
import { consultarMovimientos } from "../funcionescajero/movimientos.js";
import { cambiarContraseña } from "../funcionescajero/cambiarcon.js";
import { transferir } from "../funcionescajero/transferir.js";
import { getUsuarioActivo, setUsuarioActivo } from "../variables.js";

export function menusegundario() {
  const menuPrimario = document.getElementById("menu-primario");
  const menusegundario = document.getElementById("menu-segundario");
  const salida = document.getElementById("salida");

  menuPrimario.style.display = "none";
  menusegundario.style.display = "block";

  const usuarioActivo = getUsuarioActivo();
  salida.innerHTML = `<p>Bienvenido, <strong>${usuarioActivo?.usuario || "invitado"}</strong></p>`;

  document.getElementById("btn-saldo").onclick = () => consultarSaldo();
  document.getElementById("btn-retirar").onclick = () => retirar();
  document.getElementById("btn-transferir").onclick = () => transferir();
  document.getElementById("btn-consignar").onclick = () => consignar();
  document.getElementById("btn-movimientos").onclick = () => consultarMovimientos();
  document.getElementById("btn-cambiar").onclick = () => cambiarContraseña();

  document.getElementById("btn-cerrar-sesion").onclick = () => {
    setUsuarioActivo(null);
    menusegundario.style.display = "none"
    menuPrimario.style.display = "block"
    salida.innerHTML = "<p>sesion cerrada.</p>"
  }

}

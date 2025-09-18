//importacion de variables 
import { usuarios, getUsuarioActivo, setUsuarioActivo, fecha } from "./variables.js";

//se importan las funciones de gestion de usuarios 
import { iniciarSesion } from "./funciones/iniciodesesion.js"; 
import { agregarUsuario } from "./funciones/agregar.js";

//se llaman las funciones del cajero 
import { consultarSaldo } from "./funcionescajero/consultar.js";
import { retirar } from "./funcionescajero/retirar.js";
import { transferir } from "./funcionescajero/transferir.js";
import { consignar } from "./funcionescajero/consignar.js";
import { consultarMovimientos } from "./funcionescajero/movimientos.js";
import { cambiarContraseña } from "./funcionescajero/cambiarcon.js";

//se llaman los menus
import { menuPrimario } from "./funcionesmenus/menuPrimario.js";
import { menusegundario } from "./funcionesmenus/menusegundario.js";

//se ejecuta el programa
document.addEventListener("DOMContentLoaded", () =>{

    menuPrimario();
});
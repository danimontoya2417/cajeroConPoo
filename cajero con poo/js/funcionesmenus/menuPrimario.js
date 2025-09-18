import { iniciarSesion } from "../funciones/iniciodesesion.js";
import { agregarUsuario } from "../funciones/agregar.js";
import { menusegundario } from "./menusegundario.js";
import { setUsuarioActivo } from "../variables.js";

export function menuPrimario() {
  const menu = document.getElementById("menu-primario");
  const menuinicio = document.getElementById("formulario-inicio");
  const menucrear = document.getElementById("formulario-crear");
  const salida = document.getElementById("salida");

  // Mostrar formulario de inicio
  document.getElementById("btn-iniciar").addEventListener("click", () => {
    menu.style.display = "none";
    menuinicio.style.display = "block";
  });

  // Cancelar login
  document.getElementById("btn-can").addEventListener("click", () => {
    menuinicio.style.display = "none";
    menu.style.display = "block";
  });

  // Confirmar login
  document.getElementById("btn-ent").addEventListener("click", () => {
    const usuario = document.getElementById("in-usuario").value;
    const contraseña = document.getElementById("in-contraseña").value;

    if (iniciarSesion(usuario, contraseña)) {
      salida.innerText = "Inicio de sesión exitoso";
      menuinicio.style.display = "none";
      menusegundario();
    } else {
      salida.innerText = "Usuario o contraseña incorrectos";
    }
  });

  // Crear usuario
  document.getElementById("btn-crear").addEventListener("click", () => {
    menu.style.display = "none";
    menucrear.style.display = "block";
  })

  //cancelar creacion de nuevo usuario 
  document.getElementById("btn-can-crear").addEventListener("click", () => {
    menucrear.style.display = "none"
    menu.style.display = "block";
  })

  //guardar nuevo usuario
  document.getElementById("btn-guardar-usuario").addEventListener("click", () => {
   const nuevoUsuario = document.getElementById("nuevo-usuario").value;
   const nuevaContraseña = document.getElementById("nueva-contraseña").value;

   
  if(agregarUsuario(nuevoUsuario, nuevaContraseña)){
    salida.innerText = "usuario creado correctamente"
    menucrear.style.display = "none"
    menu.style.display = "block"
  } else {
    salida.innerText = "ese usuario ya exixste"
  }
  
  })


  // Salir
  document.getElementById("btn-salir").addEventListener("click", () => {
    salida.innerText = "Gracias por usar el cajero";
    menu.style.display = "none";
  });
}

import { usuarios, setUsuarioActivo, getUsuarioActivo } from "../variables.js";
import { menusegundario } from "../funcionesmenus/menusegundario.js";

export function iniciarSesion( usuario, contraseña) {
  let encontrado = null; 
  const salida = document.getElementById("salida"); 

  for(let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].usuario === usuario && usuarios[i].contraseña === contraseña) {
      encontrado = usuarios[i];
      break
    }
  }

  if (encontrado) {
    setUsuarioActivo(encontrado);

    salida.innerHTML = `<p>Bienvenido, <strong>${encontrado.usuario}</strong></p>`;

    menusegundario();
    return true;
  } else {
    salida.innerHTML = "<p style='color:red;'>Usuario o contraseña incorrecta</p>";
    return false;
  }
}
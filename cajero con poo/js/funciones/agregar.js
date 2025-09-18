import { usuarios } from "../variables.js";

export function agregarUsuario(usuario, contraseña) {
  for(let i = 0; i < usuarios.length; i++) {
    if (usuarios [i].usuario === usuario){
      return false
    }
  }

  usuarios.push({
    usuario: usuario,
    contraseña: contraseña,
    saldo: 0,
    movimientos: []
  })

  return true
}
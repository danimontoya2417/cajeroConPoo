// Declaración de constantes y variables para el programa
export const usuarios = [
  { usuario: "juan", contraseña: "1234", saldo: 100000, movimientos: [] },
  { usuario: "maria", contraseña: "abcd", saldo: 50000, movimientos: [] }
];

let usuarioActivo = null;

export function setUsuarioActivo(usuario){
    usuarioActivo = usuario;
}

export function getUsuarioActivo(){
    return usuarioActivo
}

// Función que retorna la fecha y hora actual
export function fecha() {
  return new Date().toLocaleString();
}

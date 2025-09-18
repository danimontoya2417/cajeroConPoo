import { getUsuarioActivo } from "../variables.js";

export function cambiarContraseña() {
  const usuarioActivo = getUsuarioActivo();
  const salida = document.getElementById("salida");
  const formCambiar = document.getElementById("form-cambiar");
  const inputActual = document.getElementById("contraseña-actual");
  const inputNueva = document.getElementById("nueva-contraseña2");

  // validar usuario
  if (!usuarioActivo) {
    salida.innerHTML = "<p style='color:red;'>No hay ningún usuario activo. Inicia sesión primero.</p>";
    return;
  }

  // mostrar formulario
  formCambiar.style.display = "block";

  // confirmar cambio
  document.getElementById("btn-confirmar-cambio").onclick = () => {
    const actual = inputActual.value;
    const nueva = inputNueva.value.trim();

    if (actual !== usuarioActivo.contraseña) {
      salida.innerHTML = "<p style='color:red;'>Contraseña actual incorrecta.</p>";
      return;
    }

    if (!nueva) {
      salida.innerHTML = "<p style='color:red;'>La nueva contraseña no puede estar vacía.</p>";
      return;
    }

    usuarioActivo.contraseña = nueva;

    salida.innerHTML = `
      <h3 style="color:green;">Contraseña actualizada</h3>
      <p>Tu contraseña ha sido cambiada exitosamente.</p>`;

    // limpiar y ocultar formulario
    inputActual.value = "";
    inputNueva.value = "";
    formCambiar.style.display = "none";
  };

  // cancelar cambio
  document.getElementById("btn-cancelar-cambio").onclick = () => {
    inputActual.value = "";
    inputNueva.value = "";
    formCambiar.style.display = "none";
  };
}

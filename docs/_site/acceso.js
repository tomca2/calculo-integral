import { supabase } from "./supabase.js";

const campoUsuario = document.getElementById("usuario");
const campoContrasena = document.getElementById("contrasena");
const botonAcceso = document.getElementById("btnAcceso");

botonAcceso.addEventListener("click", async () => {
  const usuario = campoUsuario.value.trim().toLowerCase();
  const contrasena = campoContrasena.value;

  if (!usuario || !contrasena) {
    alert("Ingresa tu usuario y contraseña.");
    return;
  }

  botonAcceso.disabled = true;
  botonAcceso.textContent = "Verificando...";

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: `${usuario}@example.com`,
      password: contrasena
    });

    if (error) {
  alert(error.message);
  return;
}

    alert("¡Acceso correcto! Bienvenido a Cálculo Integral.");

  } catch (error) {
    alert("No fue posible conectar con el servidor.");
    console.error(error);

  } finally {
    botonAcceso.disabled = false;
    botonAcceso.textContent = "Iniciar sesión";
  }
});
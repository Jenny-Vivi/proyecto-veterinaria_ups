import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { app } from "./firebase-config.js";

const auth = getAuth(app);

// Escucha los cambios de estado de autenticacion en tiempo real
onAuthStateChanged(auth, (user) => {
  // Se busca el enlace de inicio de sesion
  const enlaceAuth = document.querySelector('.nav-links a[href="login.html"], .nav-links a[href*="login"], #btn-auth');

  if (enlaceAuth) {
    if (user) {
      // SI ESTA LOGUEADO: Transformamos el boton en Salir y se muestra su nombre/correo
      const nombreUsuario = user.email ? user.email.split('@')[0] : "Usuario";
      enlaceAuth.textContent = `Salir (${nombreUsuario})`;
      enlaceAuth.href = "#";
      
      // Se previene la navegacion por defecto y se ejecuta el cierre de sesion
      enlaceAuth.onclick = async (e) => {
        e.preventDefault();
        try {
          await signOut(auth);
          window.location.href = "index.html"; // Redirigir al home al salir
        } catch (error) {
          console.error("Error al cerrar sesión:", error);
        }
      };
    } else {
      // SI NO ESTA LOGUEADO: Se Asegura que el boton diga Iniciar Sesion y apunte al login
      enlaceAuth.textContent = "Iniciar Sesión";
      enlaceAuth.href = "login.html";
      enlaceAuth.onclick = null; // Limpiamos eventos previos
    }
  }
});
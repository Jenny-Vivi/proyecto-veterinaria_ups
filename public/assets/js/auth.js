// Manejo de sesión compartido: cambia "Iniciar Sesión" por "Salir" en el menú.
import { auth } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
    const enlace = document.querySelector('.nav-links a[href="login.html"]');
    if (!enlace) return;

    if (user) {
        const nombre = user.displayName || user.email.split('@')[0];
        enlace.textContent = `Salir (${nombre})`;
        enlace.href = "#";
        enlace.classList.remove('active');
        enlace.onclick = async (e) => {
            e.preventDefault();
            await signOut(auth);
            window.location.href = "index.html";
        };
    }
});

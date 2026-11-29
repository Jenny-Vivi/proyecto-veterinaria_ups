import { auth, db } from './firebase-config.js';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const formLogin = document.getElementById('form-login');
const formRegistro = document.getElementById('form-registro');
const tabLogin = document.getElementById('tab-login');
const tabRegistro = document.getElementById('tab-registro');
const mensajeEstado = document.getElementById('mensaje-estado');

function mostrarMensaje(texto, clase) {
    mensajeEstado.className = clase;
    mensajeEstado.innerText = texto;
}

function cambiarTab(modo) {
    const esLogin = modo === 'login';
    formLogin.classList.toggle('visible', esLogin);
    formRegistro.classList.toggle('visible', !esLogin);
    tabLogin.classList.toggle('activa', esLogin);
    tabRegistro.classList.toggle('activa', !esLogin);
    mensajeEstado.className = "";
    mensajeEstado.innerText = "";
}

tabLogin.addEventListener('click', () => cambiarTab('login'));
tabRegistro.addEventListener('click', () => cambiarTab('registro'));

function traducirError(error) {
    switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found': return 'Correo o contraseña incorrectos.';
        case 'auth/email-already-in-use': return 'Ese correo ya está registrado.';
        case 'auth/weak-password': return 'La contraseña debe tener al menos 6 caracteres.';
        case 'auth/invalid-email': return 'El correo no es válido.';
        case 'auth/too-many-requests': return 'Demasiados intentos. Intenta más tarde.';
        case 'auth/operation-not-allowed': return 'El acceso por correo no está habilitado en Firebase.';
        default: return 'Ocurrió un error. Intenta nuevamente.';
    }
}

formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    mostrarMensaje("Verificando...", "msg-normal");
    try {
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        await signInWithEmailAndPassword(auth, email, password);
        mostrarMensaje("¡Bienvenido! Redirigiendo...", "msg-exito");
        setTimeout(() => window.location.href = "agendar.html", 800);
    } catch (error) {
        console.error(error);
        mostrarMensaje("❌ " + traducirError(error), "msg-error");
    }
});

formRegistro.addEventListener('submit', async (e) => {
    e.preventDefault();
    mostrarMensaje("Creando cuenta...", "msg-normal");
    try {
        const nombre = document.getElementById('reg-nombre').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;

        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: nombre });
        // Colección "usuarios" según el modelo de datos (rol CLIENTE por defecto)
        await setDoc(doc(db, "usuarios", cred.user.uid), {
            uid: cred.user.uid,
            nombre,
            email,
            rol: "CLIENTE"
        });
        mostrarMensaje("¡Cuenta creada! Redirigiendo...", "msg-exito");
        setTimeout(() => window.location.href = "agendar.html", 800);
    } catch (error) {
        console.error(error);
        mostrarMensaje("❌ " + traducirError(error), "msg-error");
    }
});

// Si ya hay sesión, ir directo a agendar
onAuthStateChanged(auth, (user) => {
    if (user && !mensajeEstado.innerText) window.location.href = "agendar.html";
});

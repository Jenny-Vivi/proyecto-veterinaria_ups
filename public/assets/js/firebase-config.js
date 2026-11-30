// Se importa las funciones necesarias de los SDKs de Firebase por CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Configuracion de la aplicacion web de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDXDYUFdqIoVwp-3OY2Qt0rOFqXUElH6ss",
  authDomain: "vet-san-francisco.firebaseapp.com",
  projectId: "vet-san-francisco",
  storageBucket: "vet-san-francisco.firebasestorage.app",
  messagingSenderId: "1027618756644",
  appId: "1:1027618756644:web:98b948dfa1f526170ca0b1"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar instancias, incluyendo app que es la que pedia auth.js
export const db = getFirestore(app);
export const auth = getAuth(app);
export { app };
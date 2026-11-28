// Import the functions you need from the SDKs you need using CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXDYUFdqIoVwp-3OY2Qt0rOFqXUElH6ss",
  authDomain: "vet-san-francisco.firebaseapp.com",
  projectId: "vet-san-francisco",
  storageBucket: "vet-san-francisco.firebasestorage.app",
  messagingSenderId: "1027618756644",
  appId: "1:1027618756644:web:98b948dfa1f526170ca0b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances to use in other JS files
export const db = getFirestore(app);
export const auth = getAuth(app);
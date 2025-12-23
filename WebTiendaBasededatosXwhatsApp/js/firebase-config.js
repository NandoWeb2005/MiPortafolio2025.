// js/firebase-config.js

// 1. Importamos las librerías necesarias desde el CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// 2. Tus credenciales reales (¡Ya están puestas!)
const firebaseConfig = {
  apiKey: "AIzaSyBzjg73OM6s9pwYEwzu1SAqkFiE7P3zZ88",
  authDomain: "nexus-market-d2f44.firebaseapp.com",
  projectId: "nexus-market-d2f44",
  storageBucket: "nexus-market-d2f44.firebasestorage.app",
  messagingSenderId: "561437751850",
  appId: "1:561437751850:web:635800bb19e19b0cb6e153"
};

// 3. Inicializamos la App
const app = initializeApp(firebaseConfig);

// 4. Creamos las instancias y las EXPORTAMOS (Vital para que el resto de archivos las vean)
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("🚀 Nexus Market: Firebase conectado con éxito");
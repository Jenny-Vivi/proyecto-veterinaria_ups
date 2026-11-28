import { db } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const gridServicios = document.getElementById('grid-servicios');
const mensajeEstado = document.getElementById('mensaje-estado');

async function cargarServicios() {
    try {
        mensajeEstado.innerText = "Cargando catálogo de servicios...";
        
        const servSnapshot = await getDocs(collection(db, "servicios"));
        gridServicios.innerHTML = "";
        let contador = 0;

        servSnapshot.forEach((doc) => {
            const data = doc.data();
            contador++;

            // Creamos una tarjeta moderna para cada servicio
            const tarjeta = document.createElement('div');
            tarjeta.style.background = "white";
            tarjeta.style.padding = "1.5rem";
            tarjeta.style.borderRadius = "8px";
            tarjeta.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
            tarjeta.style.display = "flex";
            tarjeta.style.flexDirection = "column";
            tarjeta.style.justifyContent = "space-between";

            tarjeta.innerHTML = `
                <div>
                    <h3 style="color: #2c3e50; margin-bottom: 0.5rem;">${data.nombre}</h3>
                    <p style="color: #555; font-size: 0.95rem; margin-bottom: 1rem;">${data.descripcion || 'Servicio profesional para el bienestar de tu mascota.'}</p>
                </div>
                <div>
                    <p style="font-size: 1.1rem; font-weight: bold; color: #16a085; margin-bottom: 0.5rem;">Precio: $${data.precio}</p>
                    <p style="font-size: 0.9rem; color: #7f8c8d; margin-bottom: 1rem;">Duración: ${data.duracionMinutos} minutos</p>
                    <a href="agendar.html" style="display: block; text-align: center; background: #1abc9c; color: white; padding: 0.5rem; text-decoration: none; border-radius: 4px; font-weight: bold;">Reservar Turno</a>
                </div>
            `;

            gridServicios.appendChild(tarjeta);
        });

        if (contador === 0) {
            mensajeEstado.innerText = "No hay servicios disponibles en este momento.";
        } else {
            mensajeEstado.innerText = "";
        }

    } catch (error) {
        console.error("Error al cargar los servicios:", error);
        mensajeEstado.style.color = "red";
        mensajeEstado.innerText = "Error al conectar con la base de datos para cargar los servicios.";
    }
}

cargarServicios();
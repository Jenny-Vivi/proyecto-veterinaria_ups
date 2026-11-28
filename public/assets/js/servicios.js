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

            // Creamos la tarjeta 
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('tarjeta-servicio');

            tarjeta.innerHTML = `
                <div class="servicio-info">
                    <h3>${data.nombre}</h3>
                    <p class="servicio-descripcion">${data.descripcion || 'Servicio profesional para el bienestar de tu mascota.'}</p>
                </div>
                <div class="servicio-footer">
                    <p class="servicio-precio">Precio: $${data.precio}</p>
                    <p class="servicio-duracion">Duración: ${data.duracionMinutos} minutos</p>
                    <a href="agendar.html" class="btn-reservar">Reservar Turno</a>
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
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "Error al conectar con la base de datos para cargar los servicios.";
    }
}

cargarServicios();
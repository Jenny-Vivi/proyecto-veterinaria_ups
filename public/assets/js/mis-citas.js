import { db } from './firebase-config.js';
import { collection, getDocs, doc, updateDoc, query, where } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const listaCitasContainer = document.getElementById('lista-citas');
const mensajeEstado = document.getElementById('mensaje-estado');

async function cargarMisCitas() {
    try {
        mensajeEstado.innerText = "Cargando tus citas...";
        
        // Consultamos las reservas del cliente de prueba (o puedes filtrar por usuario autenticado más adelante)
        const reservasRef = collection(db, "reservas");
        const querySnapshot = await getDocs(reservasRef);

        listaCitasContainer.innerHTML = "";
        let totalCitas = 0;

        querySnapshot.forEach((reservaDoc) => {
            const data = reservaDoc.data();
            const id = reservaDoc.id;

            totalCitas++;

            // Creamos una tarjeta visual para cada cita
            const tarjeta = document.createElement('div');
            tarjeta.style.background = "white";
            tarjeta.style.padding = "1.5rem";
            tarjeta.style.borderRadius = "8px";
            tarjeta.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
            tarjeta.style.display = "flex";
            tarjeta.style.justifyContent = "space-between";
            tarjeta.style.alignItems = "center";

            const estadoColor = data.estado === "CONFIRMADA" ? "#27ae60" : "#c0392b";

            tarjeta.innerHTML = `
                <div>
                    <p><strong>Fecha:</strong> ${data.fecha}</p>
                    <p><strong>Horario:</strong> ${data.horaInicio} - ${data.horaFin}</p>
                    <p><strong>Estado:</strong> <span style="color: ${estadoColor}; font-weight: bold;">${data.estado}</span></p>
                </div>
            `;

            // Si está confirmada, permitimos cancelar la cita según las reglas de la Fase I
            if (data.estado === "CONFIRMADA") {
                const btnCancelar = document.createElement('button');
                btnCancelar.innerText = "Cancelar Cita";
                btnCancelar.style.background = "#e74c3c";
                btnCancelar.style.color = "white";
                btnCancelar.style.border = "none";
                btnCancelar.style.padding = "0.5rem 1rem";
                btnCancelar.style.borderRadius = "4px";
                btnCancelar.style.cursor = "pointer";
                btnCancelar.style.fontWeight = "bold";

                btnCancelar.addEventListener('click', async () => {
                    if (confirm("¿Estás seguro de que deseas cancelar esta cita?")) {
                        try {
                            const citaRef = doc(db, "reservas", id);
                            await updateDoc(citaRef, {
                                estado: "CANCELADA"
                            });
                            alert("Cita cancelada con éxito. El horario ha sido liberado.");
                            cargarMisCitas(); // Recargamos la lista
                        } catch (error) {
                            console.error("Error al cancelar:", error);
                            alert("No se pudo cancelar la cita.");
                        }
                    }
                });

                tarjeta.appendChild(btnCancelar);
            }

            listaCitasContainer.appendChild(tarjeta);
        });

        if (totalCitas === 0) {
            mensajeEstado.innerText = "No tienes citas registradas.";
        } else {
            mensajeEstado.innerText = "";
        }

    } catch (error) {
        console.error("Error al cargar las citas:", error);
        mensajeEstado.style.color = "red";
        mensajeEstado.innerText = "Error al conectar con la base de datos para cargar las citas.";
    }
}

cargarMisCitas();
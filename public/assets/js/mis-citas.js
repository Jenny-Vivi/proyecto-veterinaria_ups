import { db } from './firebase-config.js';
import { collection, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const listaCitasContainer = document.getElementById('lista-citas');
const mensajeEstado = document.getElementById('mensaje-estado');

async function cargarMisCitas() {
    try {
        mensajeEstado.innerText = "Cargando tus citas...";
        
        const reservasRef = collection(db, "reservas");
        const querySnapshot = await getDocs(reservasRef);

        listaCitasContainer.innerHTML = "";
        let totalCitas = 0;

        querySnapshot.forEach((reservaDoc) => {
            const data = reservaDoc.data();
            const id = reservaDoc.id;

            totalCitas++;

            // tarjeta asignandole clases CSS 
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('tarjeta-cita');

            const claseEstado = data.estado === "CONFIRMADA" ? "estado-confirmada" : "estado-cancelada";

            tarjeta.innerHTML = `
                <div class="info-cita">
                    <p><strong>Fecha:</strong> ${data.fecha}</p>
                    <p><strong>Horario:</strong> ${data.horaInicio} - ${data.horaFin}</p>
                    <p><strong>Estado:</strong> <span class="${claseEstado}">${data.estado}</span></p>
                </div>
            `;

            //  boton 
            if (data.estado === "CONFIRMADA") {
                const btnCancelar = document.createElement('button');
                btnCancelar.innerText = "Cancelar Cita";
                btnCancelar.classList.add('btn-cancelar');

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
        mensajeEstado.classList.add('error-texto');
        mensajeEstado.innerText = "Error al conectar con la base de datos para cargar las citas.";
    }
}

cargarMisCitas();
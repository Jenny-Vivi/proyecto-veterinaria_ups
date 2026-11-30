import { db, auth } from './firebase-config.js';
import { collection, getDocs, doc, updateDoc, query, where } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const listaCitasContainer = document.getElementById('lista-citas');
const mensajeEstado = document.getElementById('mensaje-estado');

async function cargarMisCitas(user) {
    try {
        mensajeEstado.innerText = "Cargando tus citas...";
        
        // Consultar solo las reservas que pertenecen al UID del usuario actual
        const reservasRef = collection(db, "reservas");
        const q = query(reservasRef, where("clienteUid", "==", user.uid));
        const querySnapshot = await getDocs(q);

        listaCitasContainer.innerHTML = "";
        let totalCitas = 0;

        querySnapshot.forEach((reservaDoc) => {
            const data = reservaDoc.data();
            const id = reservaDoc.id;

            totalCitas++;

            // Tarjeta asignando a CSS 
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

            // Boton de cancelacion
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
                            cargarMisCitas(user); // Recargamos la lista del usuario actual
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

// Escuchar el estado de autenticacion antes de cargar las citas
onAuthStateChanged(auth, (user) => {
    if (user) {
        cargarMisCitas(user);
    } else {
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "Debes iniciar sesión para ver tus citas. Redirigiendo...";
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    }
});
import { db, auth } from './firebase-config.js';
import { collection, getDocs, addDoc, query, where } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const selectServicio = document.getElementById('select-servicio');
const selectRecurso = document.getElementById('select-recurso');
const formAgendar = document.getElementById('form-agendar');
const mensajeEstado = document.getElementById('mensaje-estado');

let serviciosData = {};

async function cargarDatosFormulario() {
    try {
        // Cargar servicios desde Firestore
        const servSnapshot = await getDocs(collection(db, "servicios"));
        selectServicio.innerHTML = '<option value="">-- Seleccione un servicio --</option>';
        servSnapshot.forEach((doc) => {
            const data = doc.data();
            serviciosData[doc.id] = data.duracionMinutos;
            selectServicio.innerHTML += `<option value="${doc.id}">${data.nombre} ($${data.precio} - ${data.duracionMinutos} min)</option>`;
        });

        // Cargar recursos doctores desde Firestore
        const recSnapshot = await getDocs(collection(db, "recursos"));
        selectRecurso.innerHTML = '<option value="">-- Seleccione un profesional --</option>';
        recSnapshot.forEach((doc) => {
            const data = doc.data();
            if (data.activo) {
                selectRecurso.innerHTML += `<option value="${doc.id}">${data.nombre}</option>`;
            }
        });
    } catch (error) {
        console.error("Error al cargar los datos:", error);
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "Error al conectar con la base de datos.";
    }
}

function calcularHoraFin(horaInicio, duracionMinutos) {
    const [horas, minutos] = horaInicio.split(':').map(Number);
    const fecha = new Date();
    fecha.setHours(horas, minutos + duracionMinutos, 0, 0);
    return fecha.toTimeString().substring(0, 5);
}

function horaAMinutos(horaStr) {
    const [h, m] = horaStr.split(':').map(Number);
    return h * 60 + m;
}

formAgendar.addEventListener('submit', async (e) => {
    e.preventDefault();
    mensajeEstado.className = "msg-normal";
    mensajeEstado.innerText = "Verificando disponibilidad...";

    // Verificar si el usuario esta autenticado
    const usuarioActual = auth.currentUser;
    if (!usuarioActual) {
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "❌ Debes iniciar sesión para agendar una cita.";
        setTimeout(() => window.location.href = "login.html", 1500);
        return;
    }

    const servicioId = selectServicio.value;
    const recursoId = selectRecurso.value;
    const fecha = document.getElementById('input-fecha').value; // Formato: YYYY-MM-DD
    const horaInicio = document.getElementById('input-hora').value;
    const duracionMinutos = serviciosData[servicioId] || 15;
    const horaFin = calcularHoraFin(horaInicio, duracionMinutos);

    // --- VALIDACION DE DIAS DE LA SEMANA LUNES A SABADO ---
    const [anio, mes, dia] = fecha.split('-').map(Number);
    const fechaObjeto = new Date(anio, mes - 1, dia);
    const diaSemana = fechaObjeto.getDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado

    if (diaSemana === 0) {
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "❌ La veterinaria labora de lunes a sábado. No atendemos los domingos.";
        return;
    }
    // --------------------------------------------------------

    const nuevoInicioMin = horaAMinutos(horaInicio);
    const nuevoFinMin = horaAMinutos(horaFin);

    // VALIDACION DE HORARIO DE ATENCION DE 08:00 a 21:00
    const HORA_APERTURA = 8 * 60;   // 08:00 
    const HORA_CIERRE = 21 * 60;    // 21:00 

    if (nuevoInicioMin < HORA_APERTURA || nuevoFinMin > HORA_CIERRE || nuevoFinMin <= nuevoInicioMin) {
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "❌ El horario de atención es de 08:00 a 21:00, incluyendo la duración del servicio.";
        return;
    }
    // ----------------------------------------------------------

    try {
        const reservasRef = collection(db, "reservas");
        const q = query(
            reservasRef,
            where("recursoId", "==", recursoId),
            where("fecha", "==", fecha),
            where("estado", "==", "CONFIRMADA")
        );
        const querySnapshot = await getDocs(q);

        let hayCruce = false;
        querySnapshot.forEach((doc) => {
            const reservaExistente = doc.data();
            const existenteInicioMin = horaAMinutos(reservaExistente.horaInicio);
            const existenteFinMin = horaAMinutos(reservaExistente.horaFin);

            if (nuevoInicioMin < existenteFinMin && nuevoFinMin > existenteInicioMin) {
                hayCruce = true;
            }
        });

        if (hayCruce) {
            mensajeEstado.className = "msg-error";
            mensajeEstado.innerText = "❌ El profesional seleccionado ya tiene una reserva en ese horario. Por favor elija otra hora.";
            return;
        }

        // Guarda la cita usando el correo y UID real del usuario logueado
        await addDoc(reservasRef, {
            servicioId,
            recursoId,
            fecha,
            horaInicio,
            horaFin,
            estado: "CONFIRMADA",
            clienteEmail: usuarioActual.email,
            clienteUid: usuarioActual.uid,
            creadoEn: new Date().toISOString()
        });

        mensajeEstado.className = "msg-exito";
        mensajeEstado.innerText = "¡Cita reservada y confirmada con éxito!";
        formAgendar.reset();

    } catch (error) {
        console.error("Error al registrar:", error);
        mensajeEstado.className = "msg-error";
        mensajeEstado.innerText = "Error al procesar la reserva.";
    }
});

cargarDatosFormulario();
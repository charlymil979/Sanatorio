const API = "http://localhost:3000/api";

/* --------------------------- PACIENTES --------------------------- */

async function nuevoPaciente() {
    const dni = prompt("DNI:");
    const nombre = prompt("Apellido y Nombre:");
    const telefono = prompt("Teléfono:");
    const email = prompt("Email:");
    const nacimiento = prompt("Fecha de nacimiento (YYYY-MM-DD):");
    const sexo = prompt("Sexo (M/F):");
    const direccion = prompt("Dirección:");

    const res = await fetch(`${API}/pacientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dni, nombre, telefono, email, nacimiento, sexo, direccion })
    });

    mostrar(await res.json());
}

async function buscarPaciente() {
    const dni = prompt("Ingrese DNI del Paciente:");
    const res = await fetch(`${API}/pacientes/${dni}`);
    mostrar(await res.json());
}

async function editarPaciente() {
    const dni = prompt("DNI del paciente a editar:");

    const nombre = prompt("Nuevo nombre:");
    const telefono = prompt("Nuevo teléfono:");
    const email = prompt("Email:");
    const nacimiento = prompt("Nacimiento:");
    const sexo = prompt("Sexo:");
    const direccion = prompt("Dirección:");

    const res = await fetch(`${API}/pacientes/${dni}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, telefono, email, nacimiento, sexo, direccion })
    });

    mostrar(await res.json());
}

/* ------------------------ ESPECIALISTAS ------------------------- */

async function listarEspecialistas() {
    const res = await fetch(`${API}/especialistas`);
    mostrar(await res.json());
}

async function buscarEspecialista() {
    const esp = prompt("Ingrese especialidad:");
    const res = await fetch(`${API}/especialistas?especialidad=${esp}`);
    mostrar(await res.json());
}

async function editarEspecialista() {
    const legajo = prompt("Legajo del especialista:");
    const nombre = prompt("Nombre nuevo:");
    const especialidad = prompt("Especialidad nueva:");

    const res = await fetch(`${API}/especialistas/${legajo}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, especialidad })
    });

    mostrar(await res.json());
}

/* ----------------------------- CITAS ----------------------------- */

async function agregarCita() {
    const paciente = prompt("DNI del paciente:");
    const especialista = prompt("Legajo del especialista:");
    const fecha = prompt("Fecha (YYYY-MM-DD):");
    const hora = prompt("Hora (HH:MM):");

    const res = await fetch(`${API}/citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paciente, especialista, fecha, hora })
    });

    mostrar(await res.json());
}

async function verCitasPorDNI() {
    const dni = prompt("DNI del paciente:");
    const res = await fetch(`http://localhost:3000/api/citas/paciente/${dni}`)
;
    mostrar(await res.json());
}

async function citasPorFecha() {
    const fecha = prompt("Fecha (YYYY-MM-DD):");
    const res = await fetch(`${API}/citas?fecha=${fecha}`);
    mostrar(await res.json());
}

/* --------------------------- MODAL --------------------------- */

function mostrar(data) {
    const modal = document.getElementById("modal");
    const contenido = document.getElementById("modal-content");

    contenido.innerHTML = `
        <h3>Resultado</h3>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;

    modal.style.display = "flex";
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

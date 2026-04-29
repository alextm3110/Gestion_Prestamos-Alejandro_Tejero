let prestamos = JSON.parse(localStorage.getItem("prestamos")) || [];

const form = document.getElementById("formPrestamo");
const lista = document.getElementById("listaPrestamos");
const buscador = document.getElementById("buscador");
const filtro = document.getElementById("filtro");
const mensaje = document.getElementById("mensajeVacio");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreAlumno").value;
    const material = document.getElementById("material").value;
    const turno = document.querySelector('input[name="turno"]:checked').value;
    const devuelto = document.getElementById("devuelto").checked;
    const indice = document.getElementById("indiceEditar").value;

    const prestamo = { nombre, material, turno, devuelto };

    if (indice === "") {
        prestamos.push(prestamo);
    } else {
        prestamos[indice] = prestamo;
        document.getElementById("indiceEditar").value = "";
    }

    guardar();
    form.reset();
    renderizar();
});

function guardar() {
    localStorage.setItem("prestamos", JSON.stringify(prestamos));
}

function renderizar() {
    lista.innerHTML = "";

    let filtrados = prestamos.filter(p => 
        p.nombre.toLowerCase().includes(buscador.value.toLowerCase())
    );

    if (filtro.value === "pendientes") {
        filtrados = filtrados.filter(p => !p.devuelto);
    } else if (filtro.value === "devueltos") {
        filtrados = filtrados.filter(p => p.devuelto);
    }

    if (filtrados.length === 0) {
        mensaje.textContent = "No hay préstamos registrados";
        return;
    } else {
        mensaje.textContent = "";
    }

    filtrados.forEach((p, i) => {
        lista.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.material}</td>
                <td>${p.turno}</td>
                <td>${p.devuelto ? "Sí" : "No"}</td>
                <td>
                    <button onclick="editar(${i})">Editar</button>
                    <button onclick="eliminar(${i})">Borrar</button>
                </td>
            </tr>
        `;
    });
}

function editar(i) {
    const p = prestamos[i];

    document.getElementById("nombreAlumno").value = p.nombre;
    document.getElementById("material").value = p.material;
    document.querySelector(`input[name="turno"][value="${p.turno}"]`).checked = true;
    document.getElementById("devuelto").checked = p.devuelto;
    document.getElementById("indiceEditar").value = i;
}

function eliminar(i) {
    prestamos.splice(i, 1);
    guardar();
    renderizar();
}

buscador.addEventListener("input", renderizar);
filtro.addEventListener("change", renderizar);

renderizar();
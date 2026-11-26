// ==========================================
// SOCIALBOOST - SISTEMA DE GESTION DIGITAL
// ==========================================

// DATOS DEL SISTEMA
let publicaciones = [];
let campanas = [];
let clientes = [];

// ELEMENTOS DEL DOCUMENTO
const $ = (id) => document.getElementById(id);

// CARGAR INFORMACION DESDE JSON
async function cargarDatos() {
    try {
        const respuesta = await fetch("data.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar data.json");
        }

        const datos = await respuesta.json();

        publicaciones = datos.publicaciones || [];
        campanas = datos.campanas || [];
        clientes = datos.clientes || [];

    } catch (error) {
        console.error("Error al cargar los datos:", error);
        alert("No se pudieron cargar los datos iniciales. Comprueba data.json y utiliza Live Server.");
    }

    actualizarAplicacion();
}

// NAVEGACION ENTRE SECCIONES
function configurarNavegacion() {
    const botones = document.querySelectorAll(".nav-link");

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            mostrarSeccion(boton.dataset.section);
        });
    });

    document.querySelectorAll("[data-go]").forEach(boton => {
        boton.addEventListener("click", () => {
            mostrarSeccion(boton.dataset.go);
        });
    });
}

function mostrarSeccion(nombre) {
    document.querySelectorAll(".page-section").forEach(seccion => {
        seccion.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(boton => {
        boton.classList.remove("active");
    });

    const seccion = $(nombre);

    if (seccion) {
        seccion.classList.add("active");
    }

    const botonActivo = document.querySelector(
        `.nav-link[data-section="${nombre}"]`
    );

    if (botonActivo) {
        botonActivo.classList.add("active");
    }
}

// FUNCION PARA EVITAR INSERTAR HTML NO CONFIABLE
function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const equivalencias = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return equivalencias[caracter];
    });
}

// REGISTRAR PUBLICACIONES
function configurarPublicaciones() {
    $("formPublicacion").addEventListener("submit", evento => {
        evento.preventDefault();

        const publicacion = {
            nombre: $("nombrePublicacion").value.trim(),
            red: $("redPublicacion").value,
            fecha: $("fechaPublicacion").value,
            hora: $("horaPublicacion").value
        };

        if (!publicacion.nombre) {
            alert("Escribe el nombre de la publicación.");
            return;
        }

        publicaciones.push(publicacion);

        $("formPublicacion").reset();

        actualizarAplicacion();

        alert("¡Publicación registrada correctamente!");
    });
}

// MOSTRAR PUBLICACIONES
function mostrarPublicaciones() {
    const tabla = $("tablaPublicaciones");

    tabla.innerHTML = "";

    if (publicaciones.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="4">No hay publicaciones registradas.</td>
            </tr>
        `;
        return;
    }

    publicaciones.forEach(publicacion => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${escaparHTML(publicacion.nombre)}</td>
            <td>${escaparHTML(publicacion.red)}</td>
            <td>${escaparHTML(publicacion.fecha)}</td>
            <td>${escaparHTML(publicacion.hora)}</td>
        `;

        tabla.appendChild(fila);
    });
}

// REGISTRAR CAMPAÑAS
function configurarCampanas() {
    $("formCampana").addEventListener("submit", evento => {
        evento.preventDefault();

        const presupuesto = Number($("presupuestoCampana").value);

        if (!Number.isFinite(presupuesto) || presupuesto <= 0) {
            alert("Introduce un presupuesto válido.");
            return;
        }

        const campana = {
            nombre: $("nombreCampana").value.trim(),
            plataforma: $("plataformaCampana").value,
            presupuesto: presupuesto,
            estado: $("estadoCampana").value
        };

        if (!campana.nombre) {
            alert("Escribe el nombre de la campaña.");
            return;
        }

        campanas.push(campana);

        $("formCampana").reset();

        actualizarAplicacion();

        alert("¡Campaña registrada correctamente!");
    });
}

// MOSTRAR CAMPAÑAS
function mostrarCampanas() {
    const tabla = $("tablaCampanas");

    tabla.innerHTML = "";

    if (campanas.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="4">No hay campañas registradas.</td>
            </tr>
        `;
        return;
    }

    campanas.forEach(campana => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${escaparHTML(campana.nombre)}</td>
            <td>${escaparHTML(campana.plataforma)}</td>
            <td>$${Number(campana.presupuesto).toFixed(2)}</td>
            <td>${escaparHTML(campana.estado)}</td>
        `;

        tabla.appendChild(fila);
    });
}

// REGISTRAR CLIENTES
function configurarClientes() {
    $("formCliente").addEventListener("submit", evento => {
        evento.preventDefault();

        const cliente = {
            nombre: $("nombreCliente").value.trim(),
            marca: $("marcaCliente").value.trim(),
            correo: $("correoCliente").value.trim(),
            sector: $("sectorCliente").value.trim()
        };

        if (!cliente.nombre || !cliente.marca ||
            !cliente.correo || !cliente.sector) {
            alert("Completa todos los campos del cliente.");
            return;
        }

        clientes.push(cliente);

        $("formCliente").reset();

        actualizarAplicacion();

        alert("¡Cliente registrado correctamente!");
    });
}

// MOSTRAR CLIENTES
function mostrarClientes() {
    const tabla = $("tablaClientes");

    tabla.innerHTML = "";

    if (clientes.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="4">No hay clientes registrados.</td>
            </tr>
        `;
        return;
    }

    clientes.forEach(cliente => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${escaparHTML(cliente.nombre)}</td>
            <td>${escaparHTML(cliente.marca)}</td>
            <td>${escaparHTML(cliente.correo)}</td>
            <td>${escaparHTML(cliente.sector)}</td>
        `;

        tabla.appendChild(fila);
    });
}

// ACTUALIZAR ESTADISTICAS
function actualizarEstadisticas() {
    const campanasActivas = campanas.filter(
        campana => campana.estado === "Activa"
    ).length;

    const presupuesto = campanas.reduce(
        (total, campana) => total + Number(campana.presupuesto || 0),
        0
    );

    $("totalPublicaciones").textContent = publicaciones.length;
    $("totalCampanas").textContent = campanasActivas;
    $("totalClientes").textContent = clientes.length;

    $("presupuestoTotal").textContent =
        "$" + presupuesto.toFixed(2);

    $("estadisticaPublicaciones").textContent = publicaciones.length;
    $("estadisticaCampanas").textContent = campanas.length;
    $("estadisticaClientes").textContent = clientes.length;
}

// ACTIVIDAD RECIENTE
function mostrarActividad() {
    const contenedor = $("actividadReciente");

    const actividades = [];

    publicaciones.forEach(publicacion => {
        actividades.push(
            "Nueva publicación: " + publicacion.nombre
        );
    });

    campanas.forEach(campana => {
        actividades.push(
            "Campaña registrada: " + campana.nombre
        );
    });

    clientes.forEach(cliente => {
        actividades.push(
            "Nuevo cliente: " + cliente.marca
        );
    });

    contenedor.innerHTML = "";

    if (actividades.length === 0) {
        contenedor.textContent = "No hay actividad registrada.";
        return;
    }

    actividades.slice(-5).reverse().forEach(actividad => {
        const elemento = document.createElement("p");

        elemento.textContent = "✦ " + actividad;
        elemento.style.padding = "10px 0";
        elemento.style.borderBottom = "1px solid #eee";

        contenedor.appendChild(elemento);
    });
}

// BUSCADOR
function configurarBusqueda() {
    $("busqueda").addEventListener("input", evento => {
        const termino = evento.target.value.toLowerCase().trim();

        const tablas = [
            $("tablaPublicaciones"),
            $("tablaCampanas"),
            $("tablaClientes")
        ];

        tablas.forEach(tabla => {
            Array.from(tabla.querySelectorAll("tr")).forEach(fila => {
                const coincide = fila.textContent
                    .toLowerCase()
                    .includes(termino);

                fila.style.display = coincide ? "" : "none";
            });
        });
    });
}

// ACTUALIZAR TODA LA APLICACION
function actualizarAplicacion() {
    mostrarPublicaciones();
    mostrarCampanas();
    mostrarClientes();
    actualizarEstadisticas();
    mostrarActividad();
}

// INICIAR SISTEMA
document.addEventListener("DOMContentLoaded", async () => {
    configurarNavegacion();
    configurarPublicaciones();
    configurarCampanas();
    configurarClientes();
    configurarBusqueda();

    await cargarDatos();

    console.log("SocialBoost iniciado correctamente.");
});
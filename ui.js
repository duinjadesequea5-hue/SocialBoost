// ==========================================
 // SOCIALBOOST - INTERFAZ DE USUARIO
 // ==========================================

const $ = (id) => document.getElementById(id);

// EVITAR INSERTAR HTML NO CONFIABLE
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

// NAVEGACION ENTRE SECCIONES
export function configurarNavegacion() {
    document.querySelectorAll(".nav-link").forEach(boton => {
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

export function mostrarSeccion(nombre) {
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

// MOSTRAR PUBLICACIONES
export function mostrarPublicaciones(publicaciones) {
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

// MOSTRAR CAMPAÑAS
export function mostrarCampanas(campanas) {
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

// MOSTRAR CLIENTES
export function mostrarClientes(clientes) {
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
export function actualizarEstadisticas(publicaciones, campanas, clientes) {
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

    $("presupuestoTotal").textContent = "$" + presupuesto.toFixed(2);

    $("estadisticaPublicaciones").textContent = publicaciones.length;
    $("estadisticaCampanas").textContent = campanas.length;
    $("estadisticaClientes").textContent = clientes.length;
}

// MOSTRAR ACTIVIDAD RECIENTE
export function mostrarActividad(publicaciones, campanas, clientes) {
    const contenedor = $("actividadReciente");
    const actividades = [];

    publicaciones.forEach(publicacion => {
        actividades.push("Nueva publicación: " + publicacion.nombre);
    });

    campanas.forEach(campana => {
        actividades.push("Campaña registrada: " + campana.nombre);
    });

    clientes.forEach(cliente => {
        actividades.push("Nuevo cliente: " + cliente.marca);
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

// CONFIGURAR BUSCADOR
export function configurarBusqueda() {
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
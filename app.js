// ==========================================
 // SOCIALBOOST - ARCHIVO PRINCIPAL
 // ==========================================

import { guardarDatos, cargarDatos } from "./storage.js";

import {
    configurarNavegacion,
    mostrarPublicaciones,
    mostrarCampanas,
    mostrarClientes,
    actualizarEstadisticas,
    mostrarActividad,
    configurarBusqueda
} from "./ui.js";

// DATOS DEL SISTEMA
let publicaciones = [];
let campanas = [];
let clientes = [];

// ACTUALIZAR TODA LA APLICACION
function actualizarAplicacion() {
    mostrarPublicaciones(publicaciones);
    mostrarCampanas(campanas);
    mostrarClientes(clientes);

    actualizarEstadisticas(
        publicaciones,
        campanas,
        clientes
    );

    mostrarActividad(
        publicaciones,
        campanas,
        clientes
    );
}

// REGISTRAR PUBLICACIONES
function configurarPublicaciones() {
    document.getElementById("formPublicacion")
        .addEventListener("submit", evento => {

        evento.preventDefault();

        const publicacion = {
            nombre: document.getElementById("nombrePublicacion").value.trim(),
            red: document.getElementById("redPublicacion").value,
            fecha: document.getElementById("fechaPublicacion").value,
            hora: document.getElementById("horaPublicacion").value
        };

        if (!publicacion.nombre) {
            alert("Escribe el nombre de la publicación.");
            return;
        }

        publicaciones.push(publicacion);
        guardarDatos(publicaciones, campanas, clientes);

        document.getElementById("formPublicacion").reset();

        actualizarAplicacion();

        alert("¡Publicación registrada correctamente!");
    });
}

// REGISTRAR CAMPAÑAS
function configurarCampanas() {
    document.getElementById("formCampana")
        .addEventListener("submit", evento => {

        evento.preventDefault();

        const presupuesto = Number(
            document.getElementById("presupuestoCampana").value
        );

        if (!Number.isFinite(presupuesto) || presupuesto <= 0) {
            alert("Introduce un presupuesto válido.");
            return;
        }

        const campana = {
            nombre: document.getElementById("nombreCampana").value.trim(),
            plataforma: document.getElementById("plataformaCampana").value,
            presupuesto: presupuesto,
            estado: document.getElementById("estadoCampana").value
        };

        if (!campana.nombre) {
            alert("Escribe el nombre de la campaña.");
            return;
        }

        campanas.push(campana);
        guardarDatos(publicaciones, campanas, clientes);

        document.getElementById("formCampana").reset();

        actualizarAplicacion();

        alert("¡Campaña registrada correctamente!");
    });
}

// REGISTRAR CLIENTES
function configurarClientes() {
    document.getElementById("formCliente")
        .addEventListener("submit", evento => {

        evento.preventDefault();

        const cliente = {
            nombre: document.getElementById("nombreCliente").value.trim(),
            marca: document.getElementById("marcaCliente").value.trim(),
            correo: document.getElementById("correoCliente").value.trim(),
            sector: document.getElementById("sectorCliente").value.trim()
        };

        if (!cliente.nombre || !cliente.marca ||
            !cliente.correo || !cliente.sector) {
            alert("Completa todos los campos del cliente.");
            return;
        }

        clientes.push(cliente);
        guardarDatos(publicaciones, campanas, clientes);

        document.getElementById("formCliente").reset();

        actualizarAplicacion();

        alert("¡Cliente registrado correctamente!");
    });
}

// INICIAR SISTEMA
document.addEventListener("DOMContentLoaded", async () => {
    configurarNavegacion();
    configurarPublicaciones();
    configurarCampanas();
    configurarClientes();
    configurarBusqueda();

    try {
        const datos = await cargarDatos();

        publicaciones = datos.publicaciones || [];
        campanas = datos.campanas || [];
        clientes = datos.clientes || [];

        actualizarAplicacion();

        console.log("SocialBoost iniciado correctamente.");

    } catch (error) {
        console.error("Error al iniciar SocialBoost:", error);
        alert("No se pudo iniciar la aplicación. Comprueba data.json y los archivos JavaScript.");
    }
});
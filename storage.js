// ==========================================
 // SOCIALBOOST - ALMACENAMIENTO DE DATOS
 // ==========================================

// GUARDAR DATOS EN EL NAVEGADOR
export function guardarDatos(publicaciones, campanas, clientes) {
    const datos = {
        publicaciones,
        campanas,
        clientes
    };

    localStorage.setItem("socialBoostDatos", JSON.stringify(datos));
}

// CARGAR DATOS GUARDADOS O DATOS INICIALES
export async function cargarDatos() {
    const datosGuardados = localStorage.getItem("socialBoostDatos");

    if (datosGuardados) {
        return JSON.parse(datosGuardados);
    }

    const respuesta = await fetch("data.json");

    if (!respuesta.ok) {
        throw new Error("No se pudo cargar data.json");
    }

    const datos = await respuesta.json();

    guardarDatos(
        datos.publicaciones || [],
        datos.campanas || [],
        datos.clientes || []
    );

    return datos;
}
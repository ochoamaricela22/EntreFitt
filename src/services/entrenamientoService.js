// Definimos la URL base de tu backend de Spring Boot
const API_URL = "http://localhost:8080/api/entrenamientos";

// Función auxiliar para obtener el token del localStorage y armar las cabeceras de seguridad
const getAuthHeaders = () => {
    const token = localStorage.getItem("token"); // O como guardes tu JWT en el login
    return {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${token}` : ""
    };
};

export const entrenamientoService = {
    // 1. Registrar un nuevo entrenamiento (peso, series, repeticiones)
    crear: async (datosEntrenamiento) => {
        const respuesta = await fetch(`${API_URL}`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(datosEntrenamiento)
        });
        if (!respuesta.ok) throw new Error("Error al registrar el entrenamiento");
        return await respuesta.json();
    },

    // 2. Obtener el historial de entrenamientos de un atleta específico
    listarPorUsuario: async (usuarioId) => {
        const respuesta = await fetch(`${API_URL}/usuario/${usuarioId}`, {
            method: "GET",
            headers: getAuthHeaders()
        });
        if (!respuesta.ok) throw new Error("Error al cargar el historial de entrenamientos");
        return await respuesta.json();
    },

    // 3. Obtener métricas de las tarjetas del Dashboard (Volumen total, series, sesiones del mes)
    obtenerResumenDashboard: async (usuarioId, mes, anio) => {
        const respuesta = await fetch(`${API_URL}/usuario/${usuarioId}/resumen?mes=${mes}&anio=${anio}`, {
            method: "GET",
            headers: getAuthHeaders()
        });
        if (!respuesta.ok) throw new Error("Error al obtener el resumen mensual");
        return await respuesta.json();
    },

    // 4. Obtener datos para el gráfico de torta (Distribución por Grupo Muscular)
    obtenerDistribucionMuscular: async (usuarioId, mes, anio) => {
        const respuesta = await fetch(`${API_URL}/usuario/${usuarioId}/grupo-muscular?mes=${mes}&anio=${anio}`, {
            method: "GET",
            headers: getAuthHeaders()
        });
        if (!respuesta.ok) throw new Error("Error al obtener datos del gráfico muscular");
        return await respuesta.json();
    },

    // 5. Obtener datos para el gráfico de líneas (Asistencia y consistencia anual)
    obtenerAsistenciaAnual: async (usuarioId, anio) => {
        const respuesta = await fetch(`${API_URL}/usuario/${usuarioId}/asistencia-anual?anio=${anio}`, {
            method: "GET",
            headers: getAuthHeaders()
        });
        if (!respuesta.ok) throw new Error("Error al obtener el reporte de asistencia anual");
        return await respuesta.json();
    },

    // 6. Eliminar un registro de entrenamiento por su ID
    eliminar: async (id) => {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders()
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el registro");
        return true;
    }
};
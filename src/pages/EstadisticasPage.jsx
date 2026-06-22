import React, { useEffect, useState } from 'react';
import { entrenamientoService } from '../services/entrenamientoService';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

export const EstadisticasPage = () => {
    const [datosMusculos, setDatosMusculos] = useState([]);
    const [datosAsistencia, setDatosAsistencia] = useState([]);
    const [cargando, setCargando] = useState(true);

    const usuarioId = localStorage.getItem("usuarioId") || 1;
    const fechaActual = new Date();
    const mesActual = fechaActual.getMonth() + 1;
    const anioActual = fechaActual.getFullYear();

    // Colores modernos y deportivos para los grupos musculares (Pierna, Espalda, Pecho...)
    const COLORES = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1975'];

    useEffect(() => {
        const cargarEstadisticas = async () => {
            try {
                setCargando(true);
                
                // Llamamos a los endpoints del controlador que reestructuramos en Spring Boot
                const respuestaMusculos = await entrenamientoService.obtenerDistribucionMuscular(usuarioId, mesActual, anioActual);
                const respuestaAsistencia = await entrenamientoService.obtenerAsistenciaAnual(usuarioId, anioActual);

                setDatosMusculos(respuestaMusculos);
                setDatosAsistencia(respuestaAsistencia);
            } catch (error) {
                console.error("Error al cargar las gráficas deportivas:", error);
            } finally {
                setCargando(false);
            }
        };

        cargarEstadisticas();
    }, [usuarioId]);

    if (cargando) return <div className="text-center mt-5">Cargando tus gráficas de progreso físico...</div>;

    return (
        <div className="container mt-4">
            <h1 className="mb-4">📊 Mis Estadísticas Deportivas</h1>
            <p className="text-muted">Monitorea tu volumen de carga y tu constancia en el gimnasio durante este año.</p>

            <div className="row mt-5">
                {/* 1. GRÁFICO CIRCULAR: DISTRIBUCIÓN POR GRUPO MUSCULAR */}
                <div className="col-md-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-dark text-white">
                            <h5 className="mb-0">💪 Estímulo por Grupo Muscular (Mes Actual)</h5>
                        </div>
                        <div className="card-body d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '350px' }}>
                            {datosMusculos.length === 0 ? (
                                <p className="text-muted">No hay entrenamientos registrados este mes.</p>
                            ) : (
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={datosMusculos}
                                            dataKey="volumenTotal"
                                            nameKey="nombreGrupo"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={90}
                                            fill="#8884d8"
                                            label={(entry) => `${entry.nombreGrupo}: ${entry.porcentaje}%`}
                                        >
                                            {datosMusculos.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORES[index % COLORES.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => [`${value} kg movidos`, 'Volumen Total']} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>
                </div>

                {/* 2. GRÁFICO DE LÍNEAS: CONSISTENCIA Y ASISTENCIA ANUAL */}
                <div className="col-md-6 mb-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-dark text-white">
                            <h5 className="mb-0">🗓️ Consistencia de Asistencia (Anual)</h5>
                        </div>
                        <div className="card-body d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '350px' }}>
                            {datosAsistencia.length === 0 ? (
                                <p className="text-muted">Aún no hay historial de asistencias este año.</p>
                            ) : (
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={datosAsistencia} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                        <XAxis dataKey="mes" />
                                        <YAxis label={{ value: 'Sesiones', angle: -90, position: 'insideLeft' }} />
                                        <Tooltip formatter={(value) => [`${value} días entrenados`, 'Asistencias']} />
                                        <Line z
                                            type="monotone" 
                                            dataKey="cantidadSesiones" 
                                            stroke="#00C49F" 
                                            strokeWidth={3}
                                            activeDot={{ r: 8 }} 
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
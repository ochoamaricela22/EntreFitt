import React, { useEffect, useState } from 'react';
import { entrenamientoService } from '../services/entrenamientoService';
import { FormularioEntrenamiento } from '../components/FormularioEntrenamiento';

export const DashboardPage = () => {
    // Estados para las métricas e historial
    const [resumen, setResumen] = useState({ volumenTotalMes: 0, seriesTotales: 0, sesionesEntrenadas: 0 });
    const [historial, setHistorial] = useState([]);
    const [cargando, setCargando] = useState(true);

    const usuarioId = localStorage.getItem("usuarioId") || 1; 
    const fechaActual = new Date();
    const mesActual = fechaActual.getMonth() + 1; 
    const anioActual = fechaActual.getFullYear();

    // Función centralizada para cargar y refrescar los datos desde el Backend
    const cargarDatosDashboard = async () => {
        try {
            const datosResumen = await entrenamientoService.obtenerResumenDashboard(usuarioId, mesActual, anioActual);
            const datosHistorial = await entrenamientoService.listarPorUsuario(usuarioId);
            
            setResumen(datosResumen);
            setHistorial(datosHistorial);
        } catch (error) {
            console.error("Error al cargar los datos deportivos:", error);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        setCargando(true);
        cargarDatosDashboard();
    }, [usuarioId]);

    if (cargando) {
        return (
            <div className="min-h-screen bg-[#0d1117] flex items-center justify-center text-[#fcd34d] font-bold text-lg tracking-wide">
                <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin h-8 w-8 text-[#fcd34d]" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Cargando tus métricas de EntreFitt...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0d1117] text-white py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">
                
                {/* 👑 Encabezado del Tablero */}
                <div className="border-b border-[#21262d] pb-5">
                    <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                        🏋️‍♂️ Mi Tablero de Rendimiento <span className="text-[#fcd34d] font-black">ENTREFITT</span>
                    </h1>
                    <p className="text-gray-400 text-sm mt-2">Monitorea tus cargas, volumen y consistencia en tiempo real.</p>
                </div>

                {/* ─────────────── TARJETAS DE MÉTRICAS SUPERIORES ─────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Tarjeta 1: Carga Acumulada */}
                    <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-[#fcd34d]/40 transition duration-300">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#fcd34d]" />
                        <h5 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Carga Acumulada</h5>
                        <p className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
                            {resumen.volumenTotalMes.toLocaleString()} <span className="text-xs text-[#fcd34d]">kg</span>
                        </p>
                        <span className="text-gray-500 text-xs block mt-2">Volumen total movido este mes</span>
                    </div>

                    {/* Tarjeta 2: Series Completadas */}
                    <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-[#fcd34d]/40 transition duration-300">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#fcd34d]" />
                        <h5 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Series Completadas</h5>
                        <p className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
                            {resumen.seriesTotales} <span className="text-xs text-[#fcd34d]">series</span>
                        </p>
                        <span className="text-gray-500 text-xs block mt-2">Estímulo total acumulado</span>
                    </div>

                    {/* Tarjeta 3: Asistencia Mensual */}
                    <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-[#fcd34d]/40 transition duration-300">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#fcd34d]" />
                        <h5 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Asistencia Mensual</h5>
                        <p className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
                            {resumen.sesionesEntrenadas} <span className="text-xs text-[#fcd34d]">días</span>
                        </p>
                        <span className="text-gray-500 text-xs block mt-2">Sesiones registradas en el mes</span>
                    </div>
                </div>

                {/* ─────────────── FORMULARIO DE REGISTRO INTERACTIVO ─────────────── */}
                <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-1 shadow-xl">
                    <FormularioEntrenamiento onEntrenamientoCreado={cargarDatosDashboard} />
                </div>

                {/* ─────────────── TABLA DE ÚLTIMOS ENTRENAMIENTOS ─────────────── */}
                <div className="bg-[#161b22] border border-[#21262d] rounded-2xl shadow-xl overflow-hidden">
                    <div className="px-6 py-4 bg-[#1f242c] border-b border-[#21262d] flex items-center justify-between">
                        <h5 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                            📋 Historial Reciente de Ejercicios
                        </h5>
                        <span className="text-xs bg-[#fcd34d]/10 text-[#fcd34d] px-3 py-1 rounded-full font-semibold">
                            {historial.length} Registros
                        </span>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-[#21262d] bg-[#161b22] text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="py-4 px-6">Fecha</th>
                                    <th className="py-4 px-6">Músculo</th>
                                    <th className="py-4 px-6">Ejercicio</th>
                                    <th className="py-4 px-6 text-center">Peso</th>
                                    <th className="py-4 px-6 text-center">Series</th>
                                    <th className="py-4 px-6 text-center">Reps</th>
                                    <th className="py-4 px-6">Notas</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#21262d] text-sm text-gray-200">
                                {historial.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-10 text-gray-500 font-medium bg-[#161b22]">
                                            Aún no registras entrenamientos. ¡A darle duro a los fierros! 💪
                                        </td>
                                    </tr>
                                ) : (
                                    historial.map((entreno) => (
                                        <tr key={entreno.id} className="hover:bg-[#1f242c] transition duration-200">
                                            <td className="py-4 px-6 font-medium whitespace-nowrap">
                                                {new Date(entreno.fecha).toLocaleDateString()}
                                            </td>
                                            <td className="py-4 px-6 whitespace-nowrap">
                                                <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-[#21262d] text-gray-300 border border-[#30363d]">
                                                    {entreno.grupoMuscular?.nombre}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 font-semibold text-white whitespace-nowrap">
                                                {entreno.ejercicio?.nombreEjercicio}
                                            </td>
                                            <td className="py-4 px-6 text-center font-bold text-[#fcd34d] whitespace-nowrap">
                                                {entreno.peso} kg
                                            </td>
                                            <td className="py-4 px-6 text-center font-semibold text-gray-300 whitespace-nowrap">
                                                {entreno.series}
                                            </td>
                                            <td className="py-4 px-6 text-center font-semibold text-gray-300 whitespace-nowrap">
                                                {entreno.repeticiones}
                                            </td>
                                            <td className="py-4 px-6 text-gray-400 max-w-xs truncate">
                                                <small>{entreno.notas || '-'}</small>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};
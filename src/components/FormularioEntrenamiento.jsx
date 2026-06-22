import React, { useState, useEffect } from 'react';
import { entrenamientoService } from '../services/entrenamientoService';

export const FormularioEntrenamiento = ({ onEntrenamientoCreado }) => {
    // Estados para el formulario
    const [grupoMuscularId, setGrupoMuscularId] = useState('');
    const [ejercicioId, setEjercicioId] = useState('');
    const [peso, setPeso] = useState('');
    const [series, setSeries] = useState('');
    const [repeticiones, setRepeticiones] = useState('');
    const [notas, setNotas] = useState('');

    // Estados para los selectores (listas que vienen del Backend)
    const [gruposMusculares, setGruposMusculares] = useState([]);
    const [ejercicios, setEjercicios] = useState([]);
    const [enviando, setEnviando] = useState(false);

    // Al cargar el componente, traemos los datos de configuración del backend
    useEffect(() => {
        const cargarListas = async () => {
            try {
                const resGrupos = await fetch('http://localhost:8080/api/grupos-musculares').then(r => r.json());
                const resEjercicios = await fetch('http://localhost:8080/api/ejercicios').then(r => r.json());
                
                setGruposMusculares(resGrupos);
                setEjercicios(resEjercicios);
            } catch (error) {
                console.error("Error al cargar los selectores de ejercicios:", error);
            }
        };
        cargarListas();
    }, []);

    const manejarEnvio = async (e) => {
        e.preventDefault();
        if (!grupoMuscularId || !ejercicioId || !peso || !series || !repeticiones) {
            alert("Por favor, llena todos los campos obligatorios.");
            return;
        }

        setEnviando(true);
        const nuevoEntrenamiento = {
            usuarioId: localStorage.getItem("usuarioId") || 1, // Usuario logueado
            grupoMuscularId: parseInt(grupoMuscularId),
            ejercicioId: parseInt(ejercicioId),
            peso: parseFloat(peso),
            series: parseInt(series),
            repeticiones: parseInt(repeticiones),
            notas: notas
        };

        try {
            await entrenamientoService.crear(nuevoEntrenamiento);
            // Limpiar el formulario tras el éxito
            setPeso('');
            setSeries('');
            setRepeticiones('');
            setNotas('');
            
            // Avisar al Dashboard que se agregó un registro para que actualice los gráficos
            if (onEntrenamientoCreado) onEntrenamientoCreado();
            alert("¡Entrenamiento registrado con éxito! 💪");
        } catch (error) {
            console.error("Error al guardar:", error);
            alert("No se pudo registrar el entrenamiento.");
        } finally {
            setEnviando(false);
        }
    };

    // Estilo base reutilizable para los inputs y selectores oscuros
    const inputStyle = "w-full bg-[#0d1117] border border-[#21262d] rounded-xl py-2.5 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#fcd34d] transition duration-300 text-sm";

    return (
        <div className="bg-[#161b22] border border-[#21262d] rounded-2xl shadow-xl overflow-hidden">
            {/* Cabecera del Formulario */}
            <div className="px-6 py-4 bg-[#1f242c] border-b border-[#21262d]">
                <h5 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    ➕ Registrar Nueva Serie / Ejercicio
                </h5>
            </div>
            
            {/* Cuerpo del Formulario */}
            <div className="p-6">
                <form onSubmit={manejarEnvio} className="space-y-5">
                    
                    {/* Fila 1: Selectores principales */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Grupo Muscular */}
                        <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Grupo Muscular *</label>
                            <select 
                                className={`${inputStyle} text-gray-300`}
                                value={grupoMuscularId} 
                                onChange={(e) => setGrupoMuscularId(e.target.value)}
                            >
                                <option value="" className="bg-[#161b22]">-- Selecciona Músculo --</option>
                                {gruposMusculares.map(g => (
                                    <option key={g.id} value={g.id} className="bg-[#161b22]">{g.nombre}</option>
                                ))}
                            </select>
                        </div>

                        {/* Ejercicio */}
                        <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Ejercicio *</label>
                            <select 
                                className={`${inputStyle} text-gray-300`}
                                value={ejercicioId} 
                                onChange={(e) => setEjercicioId(e.target.value)}
                            >
                                <option value="" className="bg-[#161b22]">-- Selecciona Movimiento --</option>
                                {ejercicios.map(ej => (
                                    <option key={ej.id} value={ej.id} className="bg-[#161b22]">{ej.nombreEjercicio}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Fila 2: Métricas Numéricas */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {/* Peso */}
                        <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Peso (kg) *</label>
                            <input 
                                type="number" step="0.1" className={inputStyle} placeholder="Ej: 60"
                                value={peso} onChange={(e) => setPeso(e.target.value)} 
                            />
                        </div>

                        {/* Series */}
                        <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Series *</label>
                            <input 
                                type="number" className={inputStyle} placeholder="Ej: 4"
                                value={series} onChange={(e) => setSeries(e.target.value)} 
                            />
                        </div>

                        {/* Repeticiones */}
                        <div className="flex flex-col">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Repeticiones *</label>
                            <input 
                                type="number" className={inputStyle} placeholder="Ej: 10"
                                value={repeticiones} onChange={(e) => setRepeticiones(e.target.value)} 
                            />
                        </div>
                    </div>

                    {/* Fila 3: Notas de rendimiento */}
                    <div className="flex flex-col">
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Notas / Sensaciones</label>
                        <textarea 
                            className={`${inputStyle} h-20 resize-none`} 
                            rows="2" placeholder="Ej: RIR 2, se sintió pesado el esfuerzo..."
                            value={notas} onChange={(e) => setNotas(e.target.value)}
                        ></textarea>
                    </div>

                    {/* Botón de Registro de Alta Intensidad */}
                    <div className="pt-2">
                        <button 
                            type="submit" 
                            className="w-full bg-[#fcd34d] text-black font-extrabold py-3 px-6 rounded-xl cursor-pointer transition duration-300 hover:bg-[#fbbf24] hover:shadow-[0_0_15px_rgba(252,211,77,0.3)] disabled:opacity-50 disabled:cursor-not-allowed text-sm uppercase tracking-wider"
                            disabled={enviando}
                        >
                            {enviando ? "Guardando en bitácora..." : "🏋️‍♂️ Registrar en Bitácora"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
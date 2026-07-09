// src/components/Evaluacion/StepAnamnesis.jsx
import React, { useState } from "react";

function StepAnamnesis({ data, set, onNext, onPrev }) {
  // Estado local para agregar lesiones de forma interactiva si el usuario lo desea
  const [nuevaLesion, setNuevaLesion] = useState("");

  const zonasComunes = [
    "Hombro Izquierdo", "Hombro Derecho", 
    "Rodilla Izquierda", "Rodilla Derecho", 
    "Espalda Baja (Lumbar)", "Espalda Alta / Cuello", 
    "Muñecas", "Tobillos"
  ];

  // Alternar la selección de zonas con molestia actual
  const handleZonaToggle = (zona) => {
    const actuales = data.zonasMolestia || [];
    if (actuales.includes(zona)) {
      set({ zonasMolestia: actuales.filter(z => z !== zona) });
    } else {
      set({ zonasMolestia: [...actuales, zona] });
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          📋
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Anamnesis Historial de Salud y Lesiones</h3>
          <p className="text-xs text-gray-400">Registro de patologías crónicas, cirugías previas y dolores activos.</p>
        </div>
      </div>

      {/* Patologías Crónicas / Restricciones */}
      <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-bold text-white">1. Antecedentes Clínicos</h4>
        
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            ¿Sufre de alguna enfermedad crónica o patología? (Hipertensión, Diabetes, Asma...)
          </label>
          <input 
            type="text" 
            value={data.patologias || ""} 
            onChange={e => set({ patologias: e.target.value })}
            placeholder="Ninguna / Describa brevemente" 
            className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            ¿Ha tenido cirugías o fracturas importantes?
          </label>
          <input 
            type="text" 
            value={data.cirugias || ""} 
            onChange={e => set({ cirugias: e.target.value })}
            placeholder="No / Especificar año y tipo" 
            className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition"
          />
        </div>
      </div>

      {/* Mapa / Lista de molestias actuales */}
      <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
        <div>
          <h4 className="text-sm font-bold text-white">2. Molestias Musculoesqueléticas Actuales</h4>
          <p className="text-xs text-gray-500 mt-0.5">Selecciona las zonas donde sientas dolor o incomodidad al entrenar hoy en día:</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {zonasComunes.map((zona) => {
            const isSelected = (data.zonasMolestia || []).includes(zona);
            return (
              <button
                key={zona}
                type="button"
                onClick={() => handleZonaToggle(zona)}
                className={`text-left p-3 rounded-xl text-xs border transition flex items-center justify-between ${
                  isSelected 
                    ? "bg-rose-500/10 border-rose-500 text-rose-400 font-semibold" 
                    : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:border-gray-600 hover:text-gray-300"
                }`}
              >
                <span>{zona}</span>
                {isSelected ? <span className="text-xs">⚠️</span> : <span className="text-gray-600 text-[10px]">⚪</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notas Médicas de Seguridad */}
      <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-2">
        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          3. Observaciones Adicionales / Recomendaciones Especiales
        </label>
        <textarea 
          rows="3"
          value={data.observacionesMedicas || ""} 
          onChange={e => set({ observacionesMedicas: e.target.value })}
          placeholder="Ej: Evitar cargas axiales pesadas por molestia lumbar. Mayor énfasis en movilidad de cadera..." 
          className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition resize-none"
        />
      </div>

      {/* Navegación */}
      <div className="flex justify-between pt-4 border-t border-[#2d2550]">
        <button onClick={onPrev} className="px-5 py-2.5 bg-[#1a1630] border border-[#2d2550] text-gray-400 text-xs sm:text-sm font-medium rounded-xl hover:text-white transition">
          ← Anterior
        </button>
        <button
          onClick={onNext}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold text-sm tracking-wide shadow-lg hover:scale-[1.02] transition"
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}

export default StepAnamnesis;
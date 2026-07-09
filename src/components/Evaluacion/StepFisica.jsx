// src/components/Evaluacion/StepFisica.jsx
import React from "react";
import { calcF32, calcF33, calcF39, calcF40, calcRecuperacion, calcFrecuencia, CRITERIOS_OPTIONS } from "./evalUtils";

function StepFisica({ data, set, onNext, onPrev }) {
  const calcFns = CRITERIOS_OPTIONS.map(c => c.calc);
  const scores = CRITERIOS_OPTIONS.map((_, i) => calcFns[i](data.criterios[i]));
  const f32 = calcF32(scores);
  const f33 = calcF33(f32);
  
  // Realiza el cálculo matemático cruzado de recuperación (MRV)
  const mrvScore = calcF39(data.edad, f33, data.estresPercibido, data.calidadSueno, data.sexoBiologico);
  const isValid = data.estresPercibido !== "" && data.calidadSueno !== "";

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          📐
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Evaluación Física y Estilo de Vida</h3>
          <p className="text-xs text-gray-400">Variables antropométricas y capacidad de absorción del estrés del sistema nervioso.</p>
        </div>
      </div>

      {/* Palancas Morfológicas */}
      <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl">
        <h4 className="text-sm font-bold text-white mb-4">Estimación de Palancas Corporales</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Longitud de Pierna (cm)</label>
            <input 
              type="number" 
              value={data.longitudPierna} 
              onChange={e => set({ longitudPierna: e.target.value === "" ? "" : Number(e.target.value) })}
              placeholder="Ej. 90" 
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Longitud de Brazo (cm)</label>
            <input 
              type="number" 
              value={data.longitudBrazo} 
              onChange={e => set({ longitudBrazo: e.target.value === "" ? "" : Number(e.target.value) })}
              placeholder="Ej. 33" 
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition"
            />
          </div>
        </div>
      </div>

      {/* Estilo de vida / Control de Estrés y Descanso */}
      <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-6">
        <h4 className="text-sm font-bold text-white mb-2">Capacidad Bio-Sustentable de Recuperación</h4>
        
        {/* Slider Estrés */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nivel de Estrés Percibido (1-10)</label>
            <span className="text-2xl font-black text-purple-400 font-mono">{data.estresPercibido !== "" ? data.estresPercibido : "—"}</span>
          </div>
          <input 
            type="range" min="1" max="10" 
            value={data.estresPercibido !== "" ? data.estresPercibido : 1}
            onChange={e => set({ estresPercibido: Number(e.target.value) })}
            className="w-full h-1.5 bg-[#1a1630] accent-purple-500 rounded-lg appearance-none cursor-pointer"
          />
          {data.estresPercibido !== "" && (
            <div className={`p-2.5 rounded-xl text-xs font-semibold border ${data.estresPercibido <= 3 ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400" : data.estresPercibido <= 6 ? "bg-amber-500/5 border-amber-500/30 text-amber-400" : "bg-rose-500/5 border-rose-500/30 text-rose-400"}`}>
              {data.estresPercibido <= 3 ? "🛡️ (+5 pts) — Estrés Bajo: Recuperación celular óptima." : data.estresPercibido <= 6 ? "⚖️ (+3 pts) — Estrés Moderado: Tolerancia normal." : "⚠️ (+1 pt) — Estrés Alto: Capacidad de asimilación drásticamente reducida."}
            </div>
          )}
        </div>

        {/* Slider Sueño */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Calidad de Sueño / Descanso (1-10)</label>
            <span className="text-2xl font-black text-purple-400 font-mono">{data.calidadSueno !== "" ? data.calidadSueno : "—"}</span>
          </div>
          <input 
            type="range" min="1" max="10" 
            value={data.calidadSueno !== "" ? data.calidadSueno : 1}
            onChange={e => set({ calidadSueno: Number(e.target.value) })}
            className="w-full h-1.5 bg-[#1a1630] accent-purple-500 rounded-lg appearance-none cursor-pointer"
          />
          {data.calidadSueno !== "" && (
            <div className={`p-2.5 rounded-xl text-xs font-semibold border ${data.calidadSueno >= 8 ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400" : data.calidadSueno >= 5 ? "bg-amber-500/5 border-amber-500/30 text-amber-400" : "bg-rose-500/5 border-rose-500/30 text-rose-400"}`}>
              {data.calidadSueno >= 8 ? "💤 (+5 pts) — Sueño Excelente: Entorno hormonal perfecto." : data.calidadSueno >= 5 ? "⏳ (+3 pts) — Descanso Aceptable." : "🚨 (+1 pt) — Sueño Deficiente: Alto riesgo de sobreentrenamiento."}
            </div>
          )}
        </div>
      </div>

      {/* Bloque Informativo MRV Preliminar */}
      {isValid && mrvScore !== "" && (
        <div className="bg-[#12101e] border border-purple-500/30 p-5 rounded-2xl shadow-inner bg-gradient-to-r from-[#12101e] to-[#131124]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400">Estimación General de Fatiga</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="bg-[#1a1630] p-2.5 rounded-xl border border-[#2d2550]"><span className="text-gray-400 block text-[9px] uppercase tracking-wider mb-0.5">Score Fatiga</span><b className="text-purple-300 font-mono text-sm">{mrvScore} / 15</b></div>
            <div className="bg-[#1a1630] p-2.5 rounded-xl border border-[#2d2550]"><span className="text-gray-400 block text-[9px] uppercase tracking-wider mb-0.5">Capacidad Recuperación</span><b className="text-white text-sm">{calcRecuperacion(mrvScore)}</b></div>
            <div className="bg-[#1a1630] p-2.5 rounded-xl border border-[#2d2550]"><span className="text-gray-400 block text-[9px] uppercase tracking-wider mb-0.5">Volumen Anual Teórico</span><b className="text-white text-sm">{calcF40(mrvScore)}</b></div>
            <div className="bg-[#1a1630] p-2.5 rounded-xl border border-[#2d2550]"><span className="text-gray-400 block text-[9px] uppercase tracking-wider mb-0.5">Frecuencia Ideal</span><b className="text-white text-sm">{calcFrecuencia(mrvScore)}</b></div>
          </div>
        </div>
      )}

      {/* Navegación */}
      <div className="flex justify-between pt-4 border-t border-[#2d2550]">
        <button onClick={onPrev} className="px-5 py-2.5 bg-[#1a1630] border border-[#2d2550] text-gray-400 text-xs sm:text-sm font-medium rounded-xl hover:text-white transition">
          ← Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg transition ${isValid ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white cursor-pointer hover:scale-[1.02]" : "bg-[#1a1630] text-gray-500 cursor-not-allowed opacity-60"}`}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}

export default StepFisica;
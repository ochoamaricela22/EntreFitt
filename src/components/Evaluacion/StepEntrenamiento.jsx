// src/components/Evaluacion/StepEntrenamiento.jsx
import React from "react";
import { CRITERIOS_OPTIONS, calcF32, calcF33 } from "./evalUtils";

function StepEntrenamiento({ data, set, onNext, onPrev }) {
  // Array de las funciones calculadoras en orden estricto
  const calcFns = CRITERIOS_OPTIONS.map(c => c.calc);
  
  // Extrae los puntajes individuales de cada selección actual
  const scores = CRITERIOS_OPTIONS.map((c, i) => calcFns[i](data.criterios[i]));
  
  const total = calcF32(scores);
  const nivel = calcF33(total);
  const allDone = data.criterios.every(v => v !== "");

  // Color dinámico según el nivel para feedback visual inmediato
  const nivelColor = nivel.includes("Principiante") ? "text-blue-400 border-blue-500/30 bg-blue-500/5" : 
                     nivel.includes("Intermedio") ? "text-amber-400 border-amber-500/30 bg-amber-500/5" : 
                     "text-emerald-400 border-emerald-500/30 bg-emerald-500/5";

  const pctBar = total !== "" ? (total / 18) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-indigo-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          🏋️
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Rúbrica — Edad de Entrenamiento</h3>
          <p className="text-xs text-gray-400">Evaluación estricta de consistencia, fuerza base e historial deportivo.</p>
        </div>
      </div>

      {/* Rúbricas de selección */}
      <div className="space-y-4">
        {CRITERIOS_OPTIONS.map((criterio, i) => {
          const selectedOpt = data.criterios[i];
          const score = scores[i];

          return (
            <div key={i} className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-3">
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-3 items-center">
                  <span className="text-lg font-mono font-black text-gray-600">0{i + 1}</span>
                  <p className="text-sm font-semibold text-gray-200 leading-tight">{criterio.label}</p>
                </div>
                
                {score !== "" && (
                  <div className="w-9 h-9 rounded-lg border flex items-center justify-center font-black text-sm bg-purple-500/10 border-purple-500 text-purple-400 shrink-0 shadow-md animate-fade-in">
                    {score}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2">
                {criterio.opts.map((opt, j) => {
                  const pts = calcFns[i](opt);
                  const isSelected = selectedOpt === opt;

                  return (
                    <button
                      key={j}
                      type="button"
                      onClick={() => {
                        const updatedCriterios = [...data.criterios];
                        updatedCriterios[i] = opt;
                        set({ criterios: updatedCriterios });
                      }}
                      className={`text-left p-3 rounded-xl text-xs sm:text-sm leading-relaxed border transition-all duration-150 ${
                        isSelected 
                          ? "bg-purple-600/10 border-purple-500 text-white font-medium" 
                          : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:border-[#5b3fd4]/40 hover:text-gray-200"
                      }`}
                    >
                      <span className="font-bold text-purple-400 mr-2">[{pts} pt{pts > 1 ? "s" : ""}]</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tarjeta de Progreso y Resultados Globales de Nivel */}
      <div className={`border p-6 rounded-2xl transition-all ${allDone ? border-purple-500/40 bg-gradient-to-br from-[#12101e] to-[#1a1630] : "border-[#2d2550] bg-[#12101e]"}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Puntuación Total</span>
            <div className="text-4xl font-black text-white mt-1">
              {total !== "" ? total : "—"}
              <span className="text-sm font-normal text-gray-500 ml-1">/ 18</span>
            </div>
          </div>
          <div className="sm:text-right">
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Nivel Clasificado</span>
            <div className={`text-xl font-bold mt-1 px-3 py-1 rounded-lg border ${allDone ? nivelColor : "text-gray-500 border-[#2d2550]"}`}>
              {nivel || "Pendiente rúbrica"}
            </div>
          </div>
        </div>

        {/* Barra de Rango Visual */}
        <div className="h-2 w-full bg-[#1a1630] rounded-full overflow-hidden border border-[#2d2550]">
          <div 
            className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pctBar}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-mono">
          <span>Principiante (≤10)</span>
          <span>Intermedio (11–14)</span>
          <span>Avanzado (&gt;14)</span>
        </div>
      </div>

      {/* Navegación */}
      <div className="flex justify-between pt-4 border-t border-[#2d2550]">
        <button onClick={onPrev} className="px-5 py-2.5 bg-[#1a1630] border border-[#2d2550] text-gray-400 text-xs sm:text-sm font-medium rounded-xl hover:text-white transition">z
          ← Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!allDone}
          className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg transition ${allDone ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white cursor-pointer hover:scale-[1.02]" : "bg-[#1a1630] text-gray-500 cursor-not-allowed opacity-60"}`}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}

export default StepEntrenamiento;
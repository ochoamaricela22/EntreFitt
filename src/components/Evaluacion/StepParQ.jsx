// src/components/Evaluacion/StepParQ.jsx
import React from "react";
import { PARQ_QUESTIONS, calcParQResult, isApto } from "./evalUtils";

function StepParQ({ data, set, onNext, onPrev }) {
  const setQ = (index, value) => {
    const updatedParq = [...data.parq];
    updatedParq[index] = value;
    set({ parq: updatedParq });
  };

  const allAnswered = data.parq.every(v => v !== "");
  const apto = isApto(data.parq);

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          🩺
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">PAR-Q — Cuestionario de Salud</h3>
          <p className="text-xs text-gray-400">Filtro de seguridad biológica obligatorio antes de iniciar.</p>
        </div>
      </div>

      {/* Lista de Preguntas */}
      <div className="space-y-3">
        {PARQ_QUESTIONS.map((question, i) => {
          const answer = data.parq[i];
          return (
            <div 
              key={i} 
              className={`flex items-start md:items-center justify-between gap-4 p-4 rounded-xl border transition ${
                answer === "SÍ" ? "bg-rose-500/5 border-rose-500/40" : 
                answer === "NO" ? "bg-emerald-500/5 border-emerald-500/40" : 
                "bg-[#12101e] border-[#2d2550]"
              }`}
            >
              <div className="flex gap-3">
                <span className="text-xs font-mono font-bold text-gray-500 mt-0.5">{i + 1}</span>
                <p className="text-sm text-gray-300 leading-relaxed">{question}</p>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQ(i, "SÍ")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition ${answer === "SÍ" ? "bg-rose-600 border-rose-500 text-white" : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:text-white"}`}
                >
                  SÍ
                </button>
                <button
                  type="button"
                  onClick={() => setQ(i, "NO")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition ${answer === "NO" ? "bg-emerald-600 border-emerald-500 text-white" : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:text-white"}`}
                >
                  NO
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerta de Resultado */}
      {allAnswered && (
        <div className={`p-4 rounded-xl font-bold text-center border text-xs sm:text-sm tracking-wide transition ${apto ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" : "bg-rose-500/10 border-rose-500 text-rose-400"}`}>
          {calcParQResult(data.parq)}
        </div>
      )}

      {/* Botones de Navegación */}
      <div className="flex justify-between pt-4 border-t border-[#2d2550]">
        <button 
          onClick={onPrev} 
          className="px-5 py-2.5 bg-[#1a1630] border border-[#2d2550] text-gray-400 text-xs sm:text-sm font-medium rounded-xl hover:text-white transition"
        >
          ← Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!allAnswered}
          className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg transition ${allAnswered ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white cursor-pointer hover:scale-[1.02]" : "bg-[#1a1630] text-gray-500 cursor-not-allowed opacity-60"}`}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}

export default StepParQ;
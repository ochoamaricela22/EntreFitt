// src/components/Evaluacion/StepFMS.jsx
import React from "react";
import { calcFMSTotal } from "./evalUtils";

function StepFMS({ data, set, onNext, onPrev }) {
  // Manejador genérico para actualizar los puntajes del FMS
  const handleScoreChange = (field, val) => {
    set({ [field]: val === "" ? "" : Number(val) });
  };

  const totalFMS = calcFMSTotal(data);

  // Lista estructurada de las pruebas FMS basadas en tus campos de estado
  const pruebas = [
    { label: "Sentadilla Profunda (Deep Squat)", type: "unico", field: "fmsSentadilla" },
    { label: "Paso de Obstáculo (Hurdle Step)", type: "bilateral", fieldDch: "fmsPaso_dch", fieldIzq: "fmsPaso_izq" },
    { label: "Zancada en Línea (In-Line Lunge)", type: "bilateral", fieldDch: "fmsZancada_dch", fieldIzq: "fmsZancada_izq" },
    { label: "Movilidad de Hombro (Shoulder Mobility)", type: "bilateral", fieldDch: "fmsHombro_dch", fieldIzq: "fmsHombro_izq" },
    { label: "Elevación Activa de Pierna Recta (ASLR)", type: "bilateral", fieldDch: "fmsElevacion_dch", fieldIzq: "fmsElevacion_izq" },
    { label: "Estabilidad de Tronco en Flexión (Push-up)", type: "unico", field: "fmsTronco" },
    { label: "Estabilidad Rotatoria (Rotary Stability)", type: "bilateral", fieldDch: "fmsRotacion_dch", fieldIzq: "fmsRotacion_izq" },
  ];

  const opcionesPuntaje = [0, 1, 2, 3];

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          🦴
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Test de Movilidad Funcional (FMS)</h3>
          <p className="text-xs text-gray-400">Puntúa de 0 a 3 cada patrón de movimiento. Se tomará el menor de cada lado.</p>
        </div>
      </div>

      {/* Listado de Ejercicios del Test */}
      <div className="space-y-4">
        {pruebas.map((p, idx) => (
          <div key={idx} className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-3">
            <h4 className="text-sm font-semibold text-gray-200">
              <span className="text-purple-400 font-mono mr-1.5">{idx + 1}.</span> {p.label}
            </h4>

            {p.type === "unico" ? (
              /* Caso de ejercicios con puntaje único */
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-gray-400 w-16">Puntaje:</span>
                <div className="flex gap-2">
                  {opcionesPuntaje.map(num => (
                    <button
                      key={num} type="button"
                      onClick={() => handleScoreChange(p.field, num)}
                      className={`w-10 h-10 rounded-xl font-bold border transition ${data[p.field] === num ? "bg-purple-600 border-purple-500 text-white" : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:text-white"}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Caso de ejercicios bilaterales (Derecho e Izquierdo) */
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 w-16">Lado Dch:</span>
                  <div className="flex gap-2">
                    {opcionesPuntaje.map(num => (
                      <button
                        key={num} type="button"
                        onClick={() => handleScoreChange(p.fieldDch, num)}
                        className={`w-10 h-10 rounded-xl font-bold border text-xs transition ${data[p.fieldDch] === num ? "bg-indigo-600 border-indigo-500 text-white" : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:text-white"}`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 w-16">Lado Izq:</span>
                  <div className="flex gap-2">
                    {opcionesPuntaje.map(num => (
                      <button
                        key={num} type="button"
                        onClick={() => handleScoreChange(p.fieldIzq, num)}
                        className={`w-10 h-10 rounded-xl font-bold border text-xs transition ${data[p.fieldIzq] === num ? "bg-indigo-600 border-indigo-500 text-white" : "bg-[#1a1630] border-[#2d2550] text-gray-400 hover:text-white"}`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cuadro del Resultado FMS */}
      <div className="bg-[#12101e] border border-purple-500/30 p-5 rounded-2xl flex justify-between items-center bg-gradient-to-r from-[#12101e] to-[#131124]">
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Score Compuesto FMS</span>
          <p className="text-xs text-gray-500 mt-0.5">El puntaje máximo perfecto es 21 puntos.</p>
        </div>
        <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 font-mono">
          {totalFMS} <span className="text-xs font-normal text-gray-600">/ 21</span>
        </div>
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

export default StepFMS;
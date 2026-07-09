// src/components/Evaluacion/StepResultados.jsx
import React from "react";
import { 
  calcF32, 
  calcF33, 
  calcF39, 
  calcF40, 
  calcRecuperacion, 
  calcFrecuencia, 
  calcVolumenInicial, 
  calcFMSTotal, 
  calcParQResult, 
  isApto, 
  CRITERIOS_OPTIONS 
} from "./evalUtils";

function StepResultados({ data, onPrev }) {
  // 1. Cálculos de la Rúbrica de Entrenamiento
  const calcFns = CRITERIOS_OPTIONS.map(c => c.calc);
  const scoresCriterios = CRITERIOS_OPTIONS.map((_, i) => calcFns[i](data.criterios[i]));
  const scoreRubricaTotal = calcF32(scoresCriterios);
  const nivelClasificado = calcF33(scoreRubricaTotal);

  // 2. Cálculos Bio-Sustentables de Recuperación (MRV)
  const scoreFatigaMRV = calcF39(data.edad, nivelClasificado, data.estresPercibido, data.calidadSueno, data.sexoBiologico);
  const volumenAnualTeorico = calcF40(scoreFatigaMRV);
  const capacidadRecuperacion = calcRecuperacion(scoreFatigaMRV);
  const frecuenciaIdeal = calcFrecuencia(scoreFatigaMRV);
  const volumenInicialMicrociclo = calcVolumenInicial(scoreFatigaMRV);

  // 3. Cálculos de Movilidad FMS
  const totalFMS = calcFMSTotal(data);
  const parqApto = isApto(data.parq);

  // Función simulada para guardar en base de datos en el futuro
  const handleGuardarEvaluacion = () => {
    alert(`¡Evaluación de ${data.nombre} guardada con éxito en EntreFitt!`);
    console.log("Payload final para backend:", { ...data, scoreFatigaMRV, totalFMS });
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-xl font-bold text-white shadow-md">
          📊
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Reporte Consolidado Final</h3>
          <p className="text-xs text-gray-400">Prescripción teórica automatizada basada en algoritmos morfofuncionales.</p>
        </div>
      </div>

      {/* Alerta Médica Crítica */}
      <div className={`p-4 rounded-xl border text-xs sm:text-sm font-bold text-center tracking-wide ${parqApto ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-rose-500/10 border-rose-500/30 text-rose-400 animate-pulse"}`}>
        {calcParQResult(data.parq)}
      </div>

      {/* Grid de Resultados Principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Tarjeta 1: Perfil de Carga Inicial */}
        <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
          <div className="border-b border-[#1a1630] pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Prescripción de Volumen</h4>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Nivel del Atleta</span>
              <span className="text-sm font-bold text-white">{nivelClasificado || "No evaluado"}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Volumen Inicial Recomendado</span>
              <span className="text-lg font-black text-indigo-400 font-mono">{volumenInicialMicrociclo || "—"}</span>
              <span className="text-[10px] text-gray-400 block mt-0.5">Series efectivas por microciclo.</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Frecuencia Semanal Sugerida</span>
              <span className="text-sm font-bold text-white">{frecuenciaIdeal || "—"}</span>
            </div>
          </div>
        </div>

        {/* Tarjeta 2: Capacidad Tolerancia Nerviosa */}
        <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
          <div className="border-b border-[#1a1630] pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Capacidad de Recuperación (MRV)</h4>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Score Fatiga Acumulado</span>
              <span className="text-sm font-bold text-white font-mono">{scoreFatigaMRV ? `${scoreFatigaMRV} / 15` : "—"}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Capacidad de Absorción</span>
              <span className="text-sm font-bold text-white">{capacidadRecuperacion || "—"}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Techo de Carga Anual (Volumen Máximo)</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">{volumenAnualTeorico || "—"}</span>
            </div>
          </div>
        </div>

        {/* Tarjeta 3: Movilidad y Estructura */}
        <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
          <div className="border-b border-[#1a1630] pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Análisis Biomecánico y FMS</h4>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-[#1a1630] p-2.5 rounded-xl border border-[#2d2550]">
              <span className="text-xs text-gray-400">Puntaje FMS Compuesto:</span>
              <span className="text-sm font-black text-white font-mono">{totalFMS} / 21</span>
            </div>
            <div className="text-[11px] text-gray-400 leading-relaxed p-1">
              {totalFMS <= 14 
                ? "⚠️ Score FMS en rango de riesgo de lesión. Priorizar patrones de movimiento antes de sobrecargar." 
                : "✅ Movilidad funcional simétrica y apta para incrementos progresivos de intensidad."}
            </div>
          </div>
        </div>

        {/* Tarjeta 4: Resumen Clínico (Anamnesis) */}
        <div className="bg-[#12101e] border border-[#2d2550] p-5 rounded-2xl space-y-4">
          <div className="border-b border-[#1a1630] pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Restricciones de la Anamnesis</h4>
          </div>
          <div className="space-y-2 text-xs">
            <div>
              <span className="text-[10px] text-gray-500 block uppercase">Zonas con molestia activa:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {data.zonasMolestia && data.zonasMolestia.length > 0 ? (
                  data.zonasMolestia.map(z => (
                    <span key={z} className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-2 py-0.5 rounded-md text-[10px] font-medium">
                      ⚠️ {z}
                    </span>
                  ))
                ) : (
                  <span className="text-emerald-400 text-[11px]">Ninguna zona con dolor reportado.</span>
                )}
              </div>
            </div>
            {data.observacionesMedicas && (
              <div className="pt-1">
                <span className="text-[10px] text-gray-500 block uppercase">Indicaciones especiales:</span>
                <p className="text-gray-300 italic text-[11px] mt-0.5 bg-[#1a1630] p-2 rounded-xl border border-[#2d2550]">{data.observacionesMedicas}</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Botones de Acción de Envío */}
      <div className="flex justify-between pt-5 border-t border-[#2d2550]">
        <button onClick={onPrev} className="px-5 py-2.5 bg-[#1a1630] border border-[#2d2550] text-gray-400 text-xs sm:text-sm font-medium rounded-xl hover:text-white transition">
          ← Modificar Datos
        </button>
        <button
          onClick={handleGuardarEvaluacion}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold text-sm tracking-wide shadow-xl hover:scale-[1.02] shadow-purple-500/20 transition-all cursor-pointer"
        >
          Guardar Registro Final ✓
        </button>
      </div>
    </div>
  );
}

export default StepResultados;
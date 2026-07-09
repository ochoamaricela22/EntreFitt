// src/components/Evaluacion/StepDatos.jsx
import React from "react";

function StepDatos({ data, set, onNext }) {
  // Validación para asegurar que al menos el nombre, edad y sexo estén llenos
  const isValid = data.nombre && data.edad !== "" && data.sexoBiologico;

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-4 bg-[#161b22] border border-[#21262d] p-4 rounded-xl">
        <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-[#2d2550] flex items-center justify-center text-2xl">
          👤
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Datos Personales</h3>
          <p className="text-xs text-gray-400">Información básica del usuario para inicializar el perfil.</p>
        </div>
      </div>

      {/* Formulario */}
      <div className="bg-[#12101e] border border-[#2d2550] p-6 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Nombre Completo</label>
            <input 
              type="text" 
              value={data.nombre} 
              onChange={e => set({ nombre: e.target.value })} 
              placeholder="Ej. Juan Pérez"
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Fecha de Valoración</label>
            <input 
              type="date" 
              value={data.fechaValoracion} 
              onChange={e => set({ fechaValoracion: e.target.value })} 
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Entrenador / Coach</label>
            <input 
              type="text" 
              value={data.entrenador} 
              onChange={e => set({ entrenador: e.target.value })} 
              placeholder="Nombre del Coach"
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Edad (años)</label>
            <input 
              type="number" 
              value={data.edad} 
              onChange={e => set({ edad: e.target.value === "" ? "" : Number(e.target.value) })} 
              placeholder="30"
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Sexo Biológico</label>
            <div className="flex gap-3">
              <button 
                type="button"
                onClick={() => set({ sexoBiologico: "HOMBRE" })}
                className={`flex-1 py-2.5 rounded-xl border font-semibold text-xs transition ${data.sexoBiologico === "HOMBRE" ? "border-purple-500 bg-purple-500/10 text-purple-400" : "border-[#2d2550] bg-[#1a1630] text-gray-400"}`}
              >
                ♂ Hombre
              </button>
              <button 
                type="button"
                onClick={() => set({ sexoBiologico: "MUJER" })}
                className={`flex-1 py-2.5 rounded-xl border font-semibold text-xs transition ${data.sexoBiologico === "MUJER" ? "border-purple-500 bg-purple-500/10 text-purple-400" : "border-[#2d2550] bg-[#1a1630] ztext-gray-400"}`}
              >
                ♀ Mujer
              </button>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Altura (cm)</label>
            <input 
              type="number" 
              value={data.altura} 
              onChange={e => set({ altura: e.target.value === "" ? "" : Number(e.target.value) })} 
              placeholder="175"
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Peso Actual (kg)</label>
            <input 
              type="number" 
              value={data.pesoActual} 
              onChange={e => set({ pesoActual: e.target.value === "" ? "" : Number(e.target.value) })} 
              placeholder="80"
              className="w-full bg-[#1a1630] border border-[#2d2550] rounded-xl p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-400 transition"
            />
          </div>

        </div>
      </div>

      {/* Botón Navegación */}
      <div className="flex justify-end pt-4 border-t border-[#2d2550]">
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`px-6 py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg transition ${isValid ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white cursor-pointer opacity-100 hover:scale-[1.02]" : "bg-[#1a1630] text-gray-500 cursor-not-allowed opacity-60"}`}
        >
          Continuar →
        </button>
      </div>
    </div>
  );
}

export default StepDatos;
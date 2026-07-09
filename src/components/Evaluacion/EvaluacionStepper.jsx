// src/components/Evaluacion/EvaluacionStepper.jsx
import React, { useState } from "react";
import { STEPS } from "./evalUtils";

// Importación de todos los sub-componentes modulares
import StepDatos from "./StepDatos";
import StepParQ from "./StepParQ";
import StepEntrenamiento from "./StepEntrenamiento";
import StepFisica from "./StepFisica";
import StepFMS from "./StepFMS";
import StepAnamnesis from "./StepAnamnesis";
import StepResultados from "./StepResultados";

// Estado único centralizado para toda la suite de evaluación
const STATE_INICIAL = {
  nombre: "", 
  fechaValoracion: new Date().toISOString().split("T")[0],
  edad: "", 
  pesoActual: "", 
  altura: "",
  sexoBiologico: "", 
  entrenador: "",
  parq: ["", "", "", "", "", "", ""],
  criterios: ["", "", "", "", "", ""],
  longitudPierna: "", 
  longitudBrazo: "", 
  estresPercibido: "", 
  calidadSueno: "",
  // Campos nuevos FMS
  fmsSentadilla: "", fmsPaso_dch: "", fmsPaso_izq: "", fmsZancada_dch: "", fmsZancada_izq: "",
  fmsHombro_dch: "", fmsHombro_izq: "", fmsElevacion_dch: "", fmsElevacion_izq: "",
  fmsTronco: "", fmsRotacion_dch: "", fmsRotacion_izq: "",
  // Campos nuevos Anamnesis
  patologias: "", cirugias: "", zonasMolestia: [], observacionesMedicas: ""
};

function EvaluacionStepper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(STATE_INICIAL);

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const handleNext = () => currentStep < STEPS.length - 1 && setCurrentStep(prev => prev + 1);
  const handlePrev = () => currentStep > 0 && setCurrentStep(prev => prev - 1);

  return (
    <div className="min-h-screen bg-[#0a0a12] text-[#f0eeff] py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-8">
        
        {/* Título */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 tracking-tight sm:text-4xl">
            Sistema de Evaluación Morfofuncional
          </h1>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Configuración inteligente de variables físicas, salud y volumen de entrenamiento recuperable.
          </p>
        </div>

        {/* Indicador de pasos superior */}
        <div className="bg-[#12101e] border border-[#2d2550] p-4 rounded-2xl overflow-x-auto flex items-center justify-between gap-2 scrollbar-none">
          {STEPS.map((stepName, index) => (
            <div key={index} className="flex items-center space-x-2 shrink-0">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border transition-all duration-300 ${
                  index < currentStep ? "bg-purple-600 border-purple-500 text-white" :
                  index === currentStep ? "bg-gradient-to-br from-purple-500 to-indigo-500 border-purple-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]" :
                  "bg-[#1a1630] border-[#2d2550] text-gray-500"
                }`}>
                  {index < currentStep ? "✓" : index + 1}
                </div>
                <span className={`text-[10px] tracking-wide font-medium ${index === currentStep ? "text-purple-400 font-bold" : "text-gray-500"}`}>
                  {stepName}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`h-[1px] w-6 sm:w-10 mx-1 hidden sm:block ${index < currentStep ? "bg-purple-500" : "bg-[#2d2550]"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Router de pantallas interno */}
        <div className="animate-fade-in">
          {currentStep === 0 && <StepDatos data={formData} set={updateFormData} onNext={handleNext} />}
          {currentStep === 1 && <StepParQ data={formData} set={updateFormData} onNext={handleNext} onPrev={handlePrev} />}
          {currentStep === 2 && <StepEntrenamiento data={formData} set={updateFormData} onNext={handleNext} onPrev={handlePrev} />}
          {currentStep === 3 && <StepFisica data={formData} set={updateFormData} onNext={handleNext} onPrev={handlePrev} />}
          {currentStep === 4 && <StepFMS data={formData} set={updateFormData} onNext={handleNext} onPrev={handlePrev} />}
          {currentStep === 5 && <StepAnamnesis data={formData} set={updateFormData} onNext={handleNext} onPrev={handlePrev} />}
          {currentStep === 6 && <StepResultados data={formData} onPrev={handlePrev} />}
        </div>

      </div>
    </div>
  );
}

export default EvaluacionStepper;
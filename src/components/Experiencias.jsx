import React from "react";
import { assets, testimoniData } from "../assets/assets";

const Experiencias = () => {
  return (
    <div
      className="container mx-auto py-12 lg:px-32 w-full overflow-hidden bg-[#0d1117] text-white"
      id="Experiencias"
    >
      {/* Título Estilo Deportivo Premium */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#fcd34d] tracking-tight mb-3">
          Experiencias de usuarios
        </h1>
        <p className="text-gray-400 max-w-md mx-auto text-base sm:text-lg font-normal">
          La app que te ayuda a ahorrar
        </p>
      </div>

      {/* Contenedor de Tarjetas de Testimonios */}
      <div className="flex flex-wrap justify-center gap-8">
        {testimoniData.map((testimonio, index) => (
          <div
            key={index}
            className="w-[320px] bg-[#161b22] border border-[#21262d] rounded-[24px] shadow-2xl px-8 py-8 text-center transition duration-300 hover:border-[#fcd34d] flex flex-col justify-between"
          >
            <div>
              {/* Foto de Perfil del Usuario */}
              <img
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2 border-[#21262d]"
                src={testimonio.image}
                alt={testimonio.alt}
              />
              
              {/* Nombre y Título */}
              <h2 className="text-lg text-gray-100 font-extrabold tracking-tight">
                {testimonio.name}
              </h2>
              <p className="text-[#fcd34d] text-xs font-semibold tracking-wide mb-4">
                {testimonio.title}
              </p>
              
              {/* Sistema de Calificación (Estrellas) */}
              <div className="flex justify-center gap-1 mb-4 brightness-125">
                {Array.from({ length: testimonio.rating }, (item, idx) => (
                  <img key={idx} src={assets.ztar} alt="estrella" className="w-4 h-4" />
                ))}
              </div>
            </div>

            {/* Texto de la Experiencia */}
            <p className="text-gray-300 text-sm leading-relaxed mt-2">
              "{testimonio.text}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiencias;
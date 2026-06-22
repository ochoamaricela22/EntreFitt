import React from 'react';
import { assets } from '../assets/assets'; // Ajusta la ruta si es necesario

const About = () => {
  return (
    <div 
      className="container mx-auto py-16 px-6 md:px-20 lg:px-32 my-10 w-full overflow-hidden bg-[#0d1117] text-white"
      id="About"
    >
      {/* 👑 Título Corregido: Ahora con el Amarillo Deportivo unificado */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-2">
          ENTREFITT <span className="text-[#fcd34d]">¿QUÉ ES?</span>
        </h1>
        <p className="text-gray-400 text-sm sm:text-base font-medium tracking-wide">
          Pasión por el entrenamiento
        </p>
      </div>

      {/* Contenido Principal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Imagen Izquierda con bordes redondeados premium */}
        <div className="flex justify-center">
          <img 
            src={assets.brand_img || assets.about_img} // Usa el asset correspondiente a tu imagen
            alt="Entrenamiento en equipo" 
            className="w-full max-w-lg h-auto rounded-[28px] object-cover shadow-2xl border border-[#21262d]"
          />
        </div>

        {/* Bloque Derecho: Tarjetas de Métricas y Descripción */}
        <div className="flex flex-col justify-between h-full space-y-8">
          
          {/* Grid de mini tarjetas numéricas */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-5 shadow-md">
              <h3 className="text-2xl sm:text-3xl font-black text-white">1000+</h3>
              <p className="text-gray-400 text-xs mt-1">Descargas</p>
            </div>

            <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-5 shadow-md">
              <h3 className="text-2xl sm:text-3xl font-black text-white">1+</h3>
              <p className="text-gray-400 text-xs mt-1">Años junto a ti</p>
            </div>

            <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-5 shadow-md">
              <h3 className="text-2xl sm:text-3xl font-black text-white">500+</h3>
              <p className="text-gray-400 text-xs mt-1">Valoraciones ok</p>
            </div>

            {/* 👑 Tarjeta Destacada Corregida: Cambiada de naranja a Amarillo */}
            <div className="bg-[#161b22] border border-[#21262d] rounded-2xl p-5 shadow-md">
              <h3 className="text-2xl sm:text-3xl font-black text-[#fcd34d]">
                $150K+
              </h3>
              <p className="text-gray-400 text-xs mt-1">Entrenamiento diario</p>
            </div>

          </div>

          {/* Texto Descriptivo Inferior */}
          <p className="text-gray-300 text-base leading-relaxed font-normal pt-2">
            EntreFitt es una aplicación fitness que te permite registrar tu entrenamiento con pocos toques 
            y ver al instante el impacto de tu esfuerzo. Sus funciones son intuitivas, así tu solo te preocupas 
            por alcanzar y registrar tus metas.
          </p>

        </div>

      </div>
    </div>
  );
};

export default About;

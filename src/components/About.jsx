import React from 'react';
import { assets } from '../assets/assets'; 

const About = () => {
  return (
    <div 
      className="w-full bg-[#0d1117] text-white py-20 px-6 md:px-16 lg:px-24 my-10 overflow-hidden"
      id="About"
    >
      {/* 👑 Título Minimalista */}
      <div className="mb-16">
        <span className="text-[#fcd34d] font-bold uppercase tracking-widest text-xs sm:text-sm">
          Descubre la plataforma
        </span>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mt-1">
          ENTREFITT <span className="text-gray-400">¿QUÉ ES?</span>
        </h1>
      </div>

      {/* ⚡ Contenedor de Impacto */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 items-start">
        
        {/* BLOQUE 1: Texto Descriptivo */}
        <div className="flex flex-col justify-between h-full space-y-8 lg:pr-4">
          <div className="space-y-4">
            <div className="flex space-x-1 text-[#fcd34d]">
              <span className="text-3xl font-black">≫≫</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight lowercase">
              entrefitt:training
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Una plataforma diseñada para registrar tus entrenamientos con pocos toques, permitiéndote visualizar tu evolución física real y optimizar cada repetición sin perder el foco.
            </p>
          </div>

          {/* Viñetas de energía */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-3">
              <span className="text-[#fcd34d] font-bold">⚡</span>
              <p className="text-gray-300 text-sm font-medium tracking-wide">Monitoreo de series y repeticiones.</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-[#fcd34d] font-bold">⚡</span>
              <p className="text-gray-300 text-sm font-medium tracking-wide">Control de cargas estricto.</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-[#fcd34d] font-bold">⚡</span>
              <p className="text-gray-300 text-sm font-medium tracking-wide">Optimización del tiempo de descanso.</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-[#fcd34d] font-bold">⚡</span>
              <p className="text-gray-300 text-sm font-medium tracking-wide">Bitácora activa e historial detallado.</p>
            </div>
          </div>
        </div>

        {/* BLOQUE 2: Imagen de Rutinas Intensas */}
        <div className="relative group overflow-hidden rounded-[24px] bg-[#161b22] border border-[#21262d] shadow-2xl h-[450px]">
          <img 
            src={assets?.rutinas} 
            alt="Rutinas Intensas" 
            className="w-full h-full object-cover transition duration-700 filter brightness-95 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
            <h3 className="text-2xl font-black text-white">1000+</h3>
            <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">Usuarios entrenando hoy</p>
          </div>
        </div>

        {/* BLOQUE 3: Imagen de Entrada / Login/Registro */}
        <div className="relative group overflow-hidden rounded-[24px] bg-[#161b22] border border-[#21262d] shadow-2xl h-[450px]">
          <img 
            src={assets?.loginRegistro} 
            alt="EntreFitt Login y Registro" 
            className="w-full h-full object-cover transition duration-700 filter brightness-95 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 space-y-4">
            <div className="space-y-1">
              <span className="text-xs text-[#fcd34d] font-bold tracking-widest uppercase">Tu Progreso</span>
              <div className="flex flex-col space-y-1 text-xs text-gray-300">
                <span>✦ Registra series en segundos</span>
                <span>✦ Gráficos de rendimiento en tiempo real</span>
              </div>
            </div>
            <div className="bg-[#161b22]/90 border border-[#21262d] backdrop-blur-sm rounded-xl py-2.5 px-4 flex items-center justify-between text-xs font-bold text-white shadow-lg">
              <span>Ingresar a mi Bitácora</span>
              <span className="text-[#fcd34d] text-base">➔</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
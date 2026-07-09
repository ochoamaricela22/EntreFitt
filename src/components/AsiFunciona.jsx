import React, { useEffect, useState } from "react";
import { assets, projectsData } from "../assets/assets";

const AsiFunciona = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(projectsData.length);
      } else {
        setCardsToShow(1);
      }
    };
    updateCardsToShow();

    const handleResize = () => updateCardsToShow();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };
  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1,
    );
  };

  return (
    <div
      className="container mx-auto py-12 pt-20 px-6 md:px-20 lg:px-32 my-10 w-full overflow-hidden bg-[#0d1117] text-white"
      id="AsiFunciona"
    >
      {/* 👑 Título Estilo de la Referencia: Amarillo/Naranja Eléctrico centrado */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#fcd34d] tracking-tight mb-3">
          Como funciona
        </h1>
        <p className="text-gray-400 max-w-md mx-auto text-base sm:text-lg font-normal leading-relaxed">
          Sencillo, inteligente y seguro
        </p>
      </div>

      {/* Botones de navegación minimalistas oscuros */}
      <div className="flex justify-end items-center mb-6">
        <button
          onClick={prevProject}
          className="p-3 bg-[#161b22] border border-[#30363d] text-white rounded-xl mr-2 cursor-pointer transition duration-300 hover:border-[#fcd34d]"
          aria-label="Anterior"
        >
          <img src={assets.izq} alt="izquierda" className="brightness-200 w-4 h-4" />
        </button>
        <button
          onClick={nextProject}
          className="p-3 bg-[#161b22] border border-[#30363d] text-white rounded-xl mr-2 cursor-pointer transition duration-300 hover:border-[#fcd34d]"
          aria-label="Siguiente"
        >
          <img src={assets.der} alt="derecha" className="brightness-200 w-4 h-4" />
        </button>
      </div>

      {/* Slider */}
      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((project, index) => (
            <div key={index} className="flex-shrink-0 w-full sm:w-1/3 md:w-1/4 p-2">
              
              {/* 👑 Tarjetas con el color exacto de la interfaz deportiva de la imagen image_9e09c1.png */}
              <div className="bg-[#161b22] border border-[#21262d] rounded-[28px] overflow-hidden shadow-2xl transition duration-300 hover:border-[#fcd34d] group h-full flex flex-col">
                
                <div className="p-2">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover rounded-[22px] brightness-90 transition duration-300 group-hover:brightness-100"
                  />
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <h2 className="text-lg font-bold text-gray-100 tracking-tight leading-snug group-hover:text-[#fcd34d] transition duration-300">
                    {project.title}
                  </h2>

                  {/* Detalle inferior estilizado */}
                  <div className="mt-4 pt-3 border-t border-[#21262d] flex items-center justify-between">
                    <span className="text-[#fcd34d] text-sm font-semibold tracking-wide">
                      {project.price}
                    </span>
                    <span className="text-gray-400 text-xs font-medium">
                      {project.location}
                    </span>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AsiFunciona;
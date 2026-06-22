import React from 'react';

export const Header = () => {
    return (
        <header className="bg-[#0d1117] text-white text-center py-12 border-b border-[#21262d] shadow-2xl">
            <div className="container mx-auto px-6">
                {/* 👑 Nombre de la App con la tipografía gruesa y el color deportivo de la referencia */}
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#fcd34d] tracking-wider uppercase mb-3">
                     ENTREFITT
                </h1>
                
                {/* Subtítulo limpio y estilizado en un gris claro legible */}
                <p className="text-gray-400 text-base sm:text-lg font-medium max-w-xl mx-auto leading-relaxed">
                    Tu bitácora personal de entrenamiento y rendimiento físico
                </p>
            </div>
        </header>
    );
};
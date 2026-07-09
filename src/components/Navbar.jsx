import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const [isOpen, setIsOpen] = useState(false);

    const manejarCierreSesion = () => {
        localStorage.clear(); // Limpiamos token e id del usuario
        navigate("/login");
    };

    return (
        <nav className="bg-[#0d1117] border-b border-[#21262d] sticky top-0 z-50 shadow-lg transition duration-300">
            <div className="container mx-auto px-6 py-4 flex flex-wrap justify-between items-center">
                
                {/* 🏋️‍♂️ Marca Deportiva Estilizada */}
                <Link 
                    className="text-xl font-extrabold text-[#fcd34d] tracking-wider uppercase flex items-center gap-2 hover:opacity-90 transition" 
                    to="/dashboard"
                >
                    🏋️‍♂️ TEO FIT
                </Link>
                
                {/* Botón de Menú Hamburguesa para Móviles */}
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    type="button" 
                    className="lg:hidden text-gray-400 hover:text-white focus:outline-none"
                    aria-label="Toggle navigation"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                {/* Contenedor de Enlaces y Botones */}
                <div className={`${isOpen ? 'block' : 'hidden'} w-full lg:flex lg:items-center lg:w-auto mt-4 lg:mt-0`}>
                    
                    {/* Enlaces de Navegación Condicionales */}
                    <ul className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 me-auto mb-4 lg:mb-0">
                        {token && (
                            <>
                                <li>
                                    <Link className="text-gray-300 hover:text-[#fcd34d] font-semibold text-sm transition duration-300" to="/dashboard">
                                        Bitácora
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-gray-300 hover:text-[#fcd34d] font-semibold text-sm transition duration-300" to="/estadisticas">
                                        Estadísticas
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                    
                    {/* 🔐 Botones de Control de Sesión */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2 lg:pt-0 border-t border-[#21262d] lg:border-none">
                        {token ? (
                            <button 
                                className="px-4 py-2 border border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white rounded-xl text-sm font-bold transition duration-300 shadow-sm text-center" 
                                onClick={manejarCierreSesion}
                            >
                                Cerrar Sesión
                            </button>
                        ) : (
                            <>
                                <Link 
                                    className="px-5 py-2 bg-[#fcd34d] text-black font-extrabold rounded-xl text-sm transition duration-300 hover:bg-[#fbbf24] shadow-md text-center" 
                                    to="/login"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link 
                                    className="px-4 py-2 border border-[#30363d] text-gray-300 hover:bg-[#161b22] hover:text-white rounded-xl text-sm font-bold transition duration-300 text-center"
                                    to="/register"
                                >
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </div>

                </div>

            </div>
        </nav>
    );
};
import React from 'react'
import { Swal } from 'sweetalert2';

const Contacto = () => {

    const onSubmit = async (event) => {
        event.preventDefault();

        Swal.fire({
            title: 'Enviando...',
            text: 'Por favor espera un momento',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading()
            }
        })
        const formData = new FormData(event.target);
        formData.append("access_key", "4a1d600c-03c9-48d5-8ac0-fa69354ff586");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            
            if (data.success) {
                Swal.fire({
                    title: '¡Éxito!',
                    text: 'Tu mensaje ha sido enviado correctamente',
                    icon: 'success',
                    confirmButtonColor: '#fcd34d',
                    confirmButtonText: '<span style="color: black; font-weight: bold;">Entendido</span>'
                });
                event.target.reset();
            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Hubo un problema al enviar el mensaje',
                    icon: 'error',
                    confirmButtonColor: '#ef4444'
                });
            }
        } catch (error) {
            Swal.fire({
                title: 'Error de conexión',
                text: 'No se pudo contactar con el servidor',
                icon: 'error',
                confirmButtonColor: '#ef4444'
            });
        }
    };

    return (
        <div className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-[#0d1117] text-white' id='Contacto'>
            {/* Título unificado en Amarillo Deportivo */}
            <h1 className='text-3xl sm:text-4xl font-extrabold mb-3 text-center tracking-tight'>
                Contacta <span className='text-[#fcd34d]'>con nosotros</span>
            </h1>
            <p className='text-center text-gray-400 mb-12 max-w-md mx-auto text-base font-normal'>
                Listo para dar el siguiente paso
            </p>

            {/* Formulario Estilizado */}
            <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-300 pt-4 space-y-6'>
                <div className='flex flex-wrap gap-6 md:gap-0'>
                    {/* Input Nombre */}
                    <div className='w-full md:w-1/2 text-left md:pr-3 flex flex-col'>
                        <label className="text-sm font-semibold text-gray-400 mb-2">Tu nombre</label>
                        <input 
                            className='w-full bg-[#161b22] border border-[#21262d] rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#fcd34d] transition duration-300' 
                            type="text" 
                            name='Name' 
                            placeholder='Tu nombre' 
                            required
                        />
                    </div>
                    {/* Input Email */}
                    <div className='w-full md:w-1/2 text-left md:pl-3 flex flex-col'>
                        <label className="text-sm font-semibold text-gray-400 mb-2">Tu Email</label>
                        <input 
                            className='w-full bg-[#161b22] border border-[#21262d] rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#fcd34d] transition duration-300' 
                            type="email" 
                            name='Email' 
                            placeholder='Tu email' 
                            required
                        />
                    </div>
                </div>

                {/* Textarea Mensaje */}
                <div className='text-left flex flex-col'>
                    <label className="text-sm font-semibold text-gray-400 mb-2">Mensaje</label>
                    <textarea 
                        className='w-full bg-[#161b22] border border-[#21262d] rounded-xl py-3 px-4 text-white placeholder-gray-500 h-44 resize-none focus:outline-none focus:border-[#fcd34d] transition duration-300' 
                        name="Mensaje" 
                        placeholder='Deja tu mensaje' 
                        required
                    ></textarea>
                </div>

                {/* 👑 Botón de Envío Amarillo e Interactivo */}
                <div className="pt-4">
                    <button 
                        className='bg-[#fcd34d] text-black font-extrabold py-3 px-12 rounded-xl cursor-pointer transition duration-300 hover:bg-[#fbbf24] hover:shadow-[0_0_15px_rgba(252,211,77,0.4)] transform hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto'
                    >
                        Enviar mensaje
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Contacto
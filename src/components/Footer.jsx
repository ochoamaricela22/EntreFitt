import React from 'react';

export const Footer = () => {
    return (
        <footer className="bg-[#0d1117] text-gray-500 text-center py-6 border-t border-[#21262d] w-full mt-auto">
            <div className="container mx-auto px-6">
                <small className="text-sm tracking-wide font-medium block">
                    &copy; {new Date().getFullYear()}{' '}
                    <span className="text-[#fcd34d] font-extrabold tracking-wider uppercase">
                        Entrefitt
                    </span>
                    . Todos los derechos reservados.
                </small>
            </div>
        </footer>
    );
};

export default Footer;
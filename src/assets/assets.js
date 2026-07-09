// src/assets/assets.js

import facebook from './facebook.svg';
import instagram from './instagram.svg';
import menu_icon from './menu_icon.svg';
import stars from './stars.svg';

// Tus imágenes de EntreFitt
import rutinas from './rutinas.png';
import loginRegistro from './login-registro.png';

// 💡 Datos que pide "AsiFunciona.jsx"
export const projectsData = [
    {
      title: "Plan de Entrenamiento",
      description: "Rutinas personalizadas enfocadas en hipertrofia y fuerza.",
      image: rutinas
    },
    {
      title: "Bitácora Digital",
      description: "Seguimiento estricto de tus series, repeticiones y cargas.",
      image: loginRegistro
    }
];

  

// 💡 Datos que pide "Experiencias.jsx" (Testimonios)
export const testimoniData = [
    {
        name: "Carlos Mendoza",
        role: "Usuario Activo",
        image: stars, // Puedes cambiarlo por una imagen de perfil después si deseas
        rating: 5,
        text: "Excelente plataforma. Registrar mis series de levantamiento nunca fue tan rápido, me ayuda a mantener el foco en el gimnasio."
    },
    {
        name: "Ana María Restrepo",
        role: "Entrenadora Personal",
        image: stars,
        rating: 5,
        text: "Mis alumnos usan EntreFitt para mandarme sus progresos. La interfaz limpia y el modo oscuro son perfectos."
    }
];

// Tu exportación unificada de imágenes e iconos
export const assets = {
    facebook,
    instagram,
    menu_icon,
    stars,
    rutinas,       
    loginRegistro  
};
import izq from './left.svg'
import der from './right.svg'
import ztar from './stars.svg'

// Importa las imágenes que tienes en tu carpeta según correspondan
import regisDato from './frase.png'
import regisPago from './frase2.png'
import categor from './frase3.png'
import visuali from './frase4.png' 
import pexels14 from './frase6.png' // Esta podría ser la de la sección About

// Si tienes fotos de tus usuarios para los testimonios:
import testim1 from './testim1.jpg'
import testim2 from './testim2.jpg'
import testim3 from './testim3.jpg'

export const assets = {
    izq,
    der,
    ztar,
    brand_img: pexels14 // Imagen principal para la sección About / ¿Qué es?
}

// 🏋️‍♂️ 1. Datos del Slider "Cómo Funciona" adaptados a TEO FIT
export const projectsData = [
    {
        title: "Regístrate en la Plataforma",
        price: "Paso 1",
        location: "Fácil acceso",
        image: regisDato // Cambia por la imagen que desees asociar
    },
    {
        title: "Configura tus metas diarias",
        price: "Paso 2",
        location: "Personalizado",
        image: regisPago
    },
    {
        title: "Registra tus series y repeticiones",
        price: "Paso 3",
        location: "Bitácora activa",
        image: categor
    },
    {
        title: "Analiza tu progreso físico",
        price: "Paso 4",
        location: "Estadísticas",
        image: visuali
    }
];

// 👥 2. Datos de los Testimonios de la App
export const testimoniData = [
    {
        name: "Claudia Marín",
        title: "Atleta Amateur",
        image: testim1,
        alt: "Retrato de Claudia",
        rating: 5,
        text: "No sabía cómo llevar el control exacto de mis cargas semanales. Con Fit Pulse, por fin logré poner en orden mi progreso en el gimnasio y superar mis récords personales."
    },
    {
        name: "Mario Sabio",
        title: "Entusiasta del Fitness",
        image: testim2,
        alt: "Retrato de Mario",
        rating: 4,
        text: "Esta app es una excelente herramienta para registrar las rutinas mientras entreno. Es súper rápida, intuitiva y me motiva ver la consistencia de mis entrenamientos diarios."
    },
    {
        name: "Paloma Vélez",
        title: "Powerlifter",
        image: testim3,
        alt: "Retrato de Paloma",
        rating: 5,
        text: "He estado usando Fit Pulse para hacer el seguimiento de mis ejercicios de fuerza y ha sido un cambio radical. La interfaz oscura es súper cómoda para usarla en el gimnasio."
    }
];




// src/components/Evaluacion/evalUtils.js

// ============================================================
// FÓRMULAS EXACTAS DEL EXCEL — NO MODIFICAR
// ============================================================

export function calcParQResult(parq) {
  return parq.filter(v => v === "SÍ").length > 0
    ? "⚠️  REFIERA A EVALUACIÓN MÉDICA ANTES DE INICIAR"
    : "✅  Apto para iniciar actividad física progresiva";
}

export function isApto(parq) { 
  return parq.filter(v => v === "SÍ").length === 0; 
}

function searchScore(value, one, two) {
  if (!value) return "";
  const l = value.toLowerCase();
  if (l.includes(one.toLowerCase())) return 1;
  if (l.includes(two.toLowerCase())) return 2;
  return 3;
}

export const calcF26 = v => searchScore(v, "1 punto", "2 punto");
export const calcF27 = v => searchScore(v, "1 punto", "2 punto");
export const calcF28 = v => searchScore(v, "1 puntos", "2 puntos");
export const calcF29 = v => searchScore(v, "1 pto", "2 ptos");
export const calcF30 = v => searchScore(v, "1 puntos", "2 puntos");
export const calcF31 = v => searchScore(v, "1 pto", "2 ptos");

export function calcF32(scores) {
  const nums = scores.filter(s => s !== "");
  if (!nums.length) return "";
  return nums.reduce((a, b) => a + b, 0);
}

export function calcF33(f32) {
  if (f32 === "") return "";
  if (f32 <= 10) return "🔵 Principiante";
  if (f32 <= 14) return "🟡 Intermedio";
  return "🟢 Avanzado";
}

export function calcF39(edad, f33, estres, sueno, sexo) {
  if (edad === "" || f33 === "" || estres === "" || sueno === "" || !sexo) return "";
  const e = edad < 30 ? 3 : edad <= 40 ? 2 : 1;
  const n = f33.includes("Avanzado") ? 5 : f33.includes("Intermedio") ? 3 : 1;
  const st = estres <= 3 ? 5 : estres <= 6 ? 3 : 1;
  const sl = sueno >= 8 ? 5 : sueno >= 5 ? 3 : 1;
  const sx = sexo === "HOMBRE" ? 1 : 0;
  return e + n + st + sl + sx;
}

export function calcF40(f39) {
  if (f39 === "") return "";
  if (f39 <= 7) return "80–100 series";
  if (f39 <= 12) return "100–120 series";
  return "120–150 series";
}

export function calcRecuperacion(f39) {
  if (f39 === "") return "";
  if (f39 <= 8) return "🔴 Baja";
  if (f39 <= 14) return "🟡 Media";
  return "🟢 Alta";
}

export function calcFrecuencia(f39) {
  if (f39 === "") return "";
  if (f39 <= 8) return "3 días / semana";
  if (f39 <= 14) return "4–5 días / semana";
  return "5–6 días / semana";
}

export function calcVolumenInicial(f39) {
  if (f39 === "") return "";
  if (f39 <= 8) return "60–70 series";
  if (f39 <= 14) return "70–90 series";
  return "90–120 series";
}

export function calcFMSTotal(d) {
  const s = v => (v === "" || v === undefined ? 0 : v);
  const mn = (a, b) => (a === "" && b === "") ? 0 : Math.min(s(a), s(b));
  return mn(d.fmsHombro_dch, d.fmsHombro_izq) + s(d.fmsSentadilla) +
    mn(d.fmsElevacion_dch, d.fmsElevacion_izq) + mn(d.fmsPaso_dch, d.fmsPaso_izq) +
    mn(d.fmsZancada_dch, d.fmsZancada_izq) + s(d.fmsTronco) +
    mn(d.fmsRotacion_dch, d.fmsRotacion_izq);
}

// ============================================================
// OPCIONES Y CRITERIOS
// ============================================================
export const CRITERIOS_OPTIONS = [
  {
    label: "Última vez que realizó entrenamiento de fuerza consistente",
    opts: [
      "Primera experiencia / nunca ha seguido un programa estructurado con entrenador. (1 punto)",
      "Entrenando consistentemente entre 6 meses y 2 años con programa estructurado. (2 punto)",
      "Más de 2 años entrenando en serio con programa sensato. (3 punto)",
    ],
    calc: calcF26,
  },
  {
    label: "Nivel de actividad diaria general en la actualidad",
    opts: [
      "Primera experiencia o han pasado más de 3 meses desde que entrenó por última vez. (1 punto)",
      "Ha entrenado fuerza de manera consistente hasta hace 1–2 semanas. (2 puntos)",
      "Está haciendo entrenamiento de fuerza regular 2–4 veces/semana ahora mismo. (3 puntos)",
    ],
    calc: calcF27,
  },
  {
    label: "Consistencia del entrenamiento de fuerza actual",
    opts: [
      "Totalmente sedentario (trabajo de oficina o muy poca actividad global diaria). (1 puntos)",
      "Algo activo (deportista aficionado de fin de semana o senderismo regular). (2 puntos)",
      "Muy activo (ejercicio casi a diario o trabajo físicamente activo). (3puntos)",
    ],
    calc: calcF28,
  },
  {
    label: "Historial deportivo o en competiciones",
    opts: [
      "Sin historial deportivo formal. (1 pto)",
      "Deporte recreativo o aficionado. (2 ptos)",
      "Deporte competitivo o federado. (3 ptos)",
    ],
    calc: calcF29,
  },
  {
    label: "Nivel de fuerza actual — evaluación de ejercicios básicos",
    opts: [
      "Incapaz de ejecutar sentadilla/peso muerto correctos con su peso corporal o múltiples flexiones. (1 puntos)",
      "Capaz de sentadilla/peso muerto con su peso corporal y múltiples flexiones y dominadas. (2 puntos)",
      "Sentadilla/peso muerto con 1.5× su peso corporal, dominadas con lastre, press corporal. (3 puntos)",
    ],
    calc: calcF30,
  },
  {
    label: "Puntuación prueba de movilidad funcional (FMS)",
    opts: [
      "FMS ≤ 10 puntos. (1 pto)",
      "FMS 11–14 puntos. (2 ptos)",
      "FMS ≥ 15 puntos. (3 ptos)",
    ],
    calc: calcF31,
  },
];

export const PARQ_QUESTIONS = [
  "¿Alguna vez un médico le ha dicho que tiene una condición cardíaca y que solo debe realizar actividad física recomendada por un médico?",
  "¿Siente dolor en el pecho cuando realiza actividad física?",
  "En el último mes, ¿ha sentido dolor en el pecho cuando no estaba realizando actividad física?",
  "¿Pierde el equilibrio debido a mareos o alguna vez pierde el conocimiento?",
  "¿Tiene algún problema óseo o articular que podría empeorar con un cambio en su actividad física?",
  "¿Actualmente su médico le está recetando medicamentos para la presión arterial o para el corazón?",
  "¿Conoce alguna otra razón por la cual no debería hacer actividad física?",
];

export const STEPS = ["Datos", "PAR-Q", "Entrenamiento", "Física", "FMS", "Anamnesis", "Resultados"];
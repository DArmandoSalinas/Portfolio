import { education, type Education } from "@/data/education";
import type { Locale } from "./config";

const es: Education[] = [
  {
    degree: "MSc Artificial Intelligence",
    school: "University of Essex",
    period: "09/2024 – 12/2025",
    location: "Colchester, Reino Unido",
    distinction: "Distinction",
    detail:
      "Tesis: un enfoque de machine learning para reconocimiento de emoción a partir de la variabilidad de la frecuencia cardíaca, construido de punta a punta desde PPG crudo hasta ingeniería de features y validación leave-one-participant-out. Las materias cubrieron machine learning, redes neuronales, ingeniería de lenguaje natural, sistemas inteligentes y robótica, y ciencia de datos para la toma de decisiones. Calificación: Distinction.",
    coursework: [
      "Machine Learning",
      "Intelligent Systems and Robotics",
      "Data Science and Decision Making",
      "Neural Networks",
      "Natural Language Engineering",
    ],
    certificate: "/certs/essex-msc.jpg",
    certificateAlt: "Título de MSc in Artificial Intelligence, University of Essex",
  },
  {
    degree: "Ingeniería en Mecatrónica",
    school: "Tecnológico de Monterrey",
    period: "07/2021 – 12/2025",
    location: "Monterrey, MX",
    detail:
      "La mitad de hardware de la base: sistemas de control, automatización industrial, diseño de robots, materiales y manufactura, y la física detrás de una lectura de sensor. Por eso el trabajo de ML posterior parte de la señal — vibración, temperatura, PPG — y no de un CSV ya limpio.",
    coursework: [
      "Sistemas de control",
      "Automatización industrial",
      "Diseño de robots",
      "Materiales y manufactura",
      "Pensamiento computacional",
    ],
    certificate: "/certs/tec-mecatronica.jpg",
    certificateAlt: "Título de Ingeniero en Mecatrónica, Tecnológico de Monterrey",
  },
  {
    degree: "Machine Learning Specialization",
    school: "DeepLearning.AI & Stanford Online",
    period: "sep 2024",
    detail:
      "La especialización de tres cursos de Andrew Ng — aprendizaje supervisado, redes neuronales y ensembles, luego aprendizaje no supervisado, recommenders y reinforcement learning — con un capstone calificado a lo largo del programa. Los mismos hábitos de evaluación usados después en la tesis de Essex, el monitor de RUL y el trabajo de ML en producción.",
    coursework: [
      "Supervised Machine Learning: Regression and Classification",
      "Advanced Learning Algorithms",
      "Unsupervised Learning, Recommenders, Reinforcement Learning",
    ],
    certificate: "/certs/ml-specialization.jpg",
    certificateAlt:
      "Certificado de Machine Learning Specialization, DeepLearning.AI y Stanford Online",
  },
];

export const educationByLocale: Record<Locale, Education[]> = { en: education, es };

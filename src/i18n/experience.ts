import { experience, type Role } from "@/data/experience";
import type { Locale } from "./config";

const es: Role[] = [
  {
    num: "01",
    title: "Desarrollador de IA / Ingeniero de Machine Learning e IA",
    org: "SAP",
    period: "ene 2026 — Actualidad",
    location: "SAP Labs Latin America, Monterrey",
    current: true,
    summary:
      "Construyo y opero plataformas de análisis de causa raíz de incidentes impulsadas por IA sobre SAP BTP en SAP Labs Latin America, Monterrey. Extraigo datos de incidente de varias fuentes empresariales, los preproceso y los razono con LLMs y agentes de IA para que Problem Managers y equipos internos de SAP reciban salidas de causa raíz claras y accionables.",
    points: [
      "Recolecto y extraigo datos de incidente de varias fuentes empresariales, y corro pipelines de preprocesamiento con herramientas de IA, LLMs y agentes de IA sobre SAP Business AI, AI Core, AI Launchpad y Generative AI Hub.",
      "Las plataformas entregan análisis de causa raíz para Problem Managers y equipos internos de ingeniería y operaciones de SAP, reduciendo de forma significativa los tiempos de investigación y análisis de incidentes.",
      "Distinción de apoyo: en SAP Innoweeks 2026 nuestro equipo de 14 obtuvo 1.er lugar general, Best Pitch y Best Popular Support — el primer equipo mexicano en ganar. En ReflexIA construí el microservicio de Gen AI (speech-to-text, TTS y voz a voz), un servidor de herramientas MCP, GraphRAG sobre SAP HANA Cloud y la UI SAPUI5 TypeScript estilo Joule.",
      "Tecmilenio validó el reemplazo de un stack de aprobaciones de presupuesto de 14 años en 5+ plataformas: $3.9M ahorrados al año, 3,750 horas devueltas a educadores, suficientes para financiar 518 becas estudiantiles al año.",
    ],
    tags: ["Análisis de causa raíz", "SAP BTP", "LLMs", "Agentes de IA", "Generative AI Hub"],
  },
  {
    num: "02",
    title: "Founder y desarrollador",
    org: "ARMATUS",
    orgUrl: "https://www.armatus.app/",
    period: "may 2026 — Actualidad",
    current: true,
    summary:
      "Fundé un coach de iOS de consumo con GenAI que arma la semana de entrenamiento en lugar de servir una plantilla.",
    points: [
      "El onboarding profundo — metas, equipo, lesiones, historial, estilo de vida — se vuelve el modelo del atleta.",
      "Señales diarias (energía, sueño, tiempo) y sesiones registradas reconstruyen el plan con evidencia.",
      "Mapa de sobrecarga, techo de readiness antes de la carga, estándares de técnica; el deporte híbrido cuenta como fatiga real.",
      "App móvil en producción más una API de streaming para generar el plan estructurado.",
    ],
    tags: ["Founder", "iOS", "GenAI", "API en producción", "TypeScript"],
  },
  {
    num: "03",
    title: "Trainee de datos e IA",
    org: "Interius",
    period: "sep 2025 — dic 2025",
    location: "San Pedro Garza García, N.L.",
    summary:
      "Llevé ideas de IA a MVPs que funcionan: estrategia, análisis, ingeniería de features, entrenamiento, evaluación y despliegue.",
    points: [
      "Construí segmentación avanzada de contactos para afinar la estrategia de engagement.",
      "Publiqué diagnósticos de carga y eficiencia pensados para decidir, no para un dashboard.",
      "Los desplegué como servicios Streamlit contenedorizados en Google Cloud Run.",
    ],
    tags: ["Clustering", "Streamlit", "Docker", "Cloud Run"],
  },
  {
    num: "04",
    title: "Investigador estudiante de IA",
    org: "University of Essex",
    period: "nov 2024 — sep 2025",
    location: "Colchester, Reino Unido",
    summary:
      "Construí machine learning de punta a punta para reconocimiento de emoción a partir de features de HRV derivadas de señales PPG.",
    points: [
      "Filtrado Butterworth, extracción de IBI y features de HRV en tiempo, frecuencia y no lineales.",
      "Validación leave-one-participant-out y leave-one-group-out en 62 participantes.",
      "Comparación de modelos — Random Forest, XGBoost, SVR — para regresión continua de arousal.",
    ],
    tags: ["Procesamiento de señales", "HRV", "LOPO", "Neuromarketing"],
  },
];

export const experienceByLocale: Record<Locale, Role[]> = { en: experience, es };

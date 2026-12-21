import {
  cvAwards,
  cvCerts,
  cvEducation,
  cvProjects,
  cvRoles,
  cvSkills,
  cvSpokenLanguages,
  cvSummary,
  type CvCertGroup,
  type CvProject,
  type CvRole,
} from "@/data/resume";
import type { Locale } from "./config";

const summaryEs =
  "Ingeniero de IA y Machine Learning que construye plataformas de análisis de causa raíz de incidentes sobre SAP BTP — extracción de datos de varias fuentes, preprocesamiento, LLMs y agentes de IA para Problem Managers y equipos internos de SAP. MSc Artificial Intelligence (Distinction, University of Essex); Ingeniería en Mecatrónica, Tecnológico de Monterrey. 1.er lugar general en SAP Innoweeks 2026. Fundador de ARMATUS, un coach de entrenamiento con IA en iOS en producción.";

const rolesEs: CvRole[] = [
  {
    title: "Desarrollador de IA / Ingeniero de Machine Learning e IA",
    org: "SAP",
    period: "ene 2026 — Actualidad",
    location: "Monterrey, México",
    bullets: [
      "Construyo y opero plataformas de análisis de causa raíz de incidentes impulsadas por IA sobre SAP BTP: extraigo datos de incidente de varias fuentes empresariales, corro pipelines de preprocesamiento con herramientas de IA, LLMs y agentes de IA sobre SAP Business AI, AI Core, AI Launchpad y Generative AI Hub, y entrego salidas de causa raíz accionables para Problem Managers y equipos internos de SAP — reduciendo de forma significativa los tiempos de investigación y análisis.",
      "Distinción de apoyo en SAP Innoweeks 2026: 1.er lugar general, Best Pitch, Best Popular Support; primer equipo mexicano en ganar. Construí el microservicio Gen AI de ReflexIA — STT, TTS y voz a voz (ElevenLabs), un servidor de herramientas MCP, GraphRAG en SAP HANA Cloud y una UI SAPUI5 TypeScript estilo Joule.",
      "Tecmilenio validó el impacto de reemplazar un stack de aprobaciones de 14 años en 5+ plataformas: $3.9M de ahorro anual, 3,750 horas devueltas a educadores, equivalentes a 518 becas estudiantiles al año.",
    ],
  },
  {
    title: "Founder e ingeniero de machine learning",
    org: "ARMATUS (armatus.app)",
    period: "may 2026 — Actualidad",
    location: "Monterrey, México",
    bullets: [
      "Fundé y publiqué un coach de entrenamiento de iOS con IA generativa en producción: onboarding, generación de plan, tracking de sesión en vivo y progresión, bilingüe EN/ES.",
      "Arquitecté un protocolo cerrado de cinco etapas (calibrar, planear, adaptar, ejecutar, evolucionar) que regenera cada semana a partir de series registradas, PRs y fatiga acumulada en lugar de servir una plantilla estática.",
      "Construí una API de streaming que convierte un perfil de atleta más señales diarias de readiness (energía, sueño, tiempo) en un plan semanal dosificado con justificación explícita.",
      "Modelé el trabajo de endurance como carga sistémica real para que el volumen de fuerza se ajuste solo detrás de un techo de readiness; soy dueño de toda la superficie, del cliente móvil a la API.",
    ],
  },
  {
    title: "Trainee de datos e IA",
    org: "Interius",
    period: "sep 2025 — dic 2025",
    location: "San Pedro Garza García, N.L., México",
    bullets: [
      "Entregué MVPs de IA de punta a punta — encuadre del problema, ingeniería de features, entrenamiento, evaluación y despliegue.",
      "Construí segmentación de contactos por engagement, geografía y actividad de canal, convirtiendo una lista plana en cohortes accionables para outreach personalizado.",
      "Publiqué diagnósticos de carga y eficiencia como servicios Streamlit contenedorizados en Google Cloud Run para acceso self-serve de stakeholders.",
    ],
  },
  {
    title: "Investigador de IA",
    org: "University of Essex",
    period: "nov 2024 — sep 2025",
    location: "Colchester, Reino Unido",
    bullets: [
      "Construí un pipeline de reconocimiento de emoción de punta a punta a partir de PPG en 62 participantes, alcanzando Pearson r = 0.5975 y RMSE 0.154 para arousal continuo, por encima del r ≈ 0.40 reportado en trabajo comparable solo con PPG.",
      "Ingenié 30+ features de HRV en dominios de tiempo, frecuencia (Welch PSD) y Poincaré no lineal, con normalización de baseline por sujeto.",
      "Validé bajo validación cruzada leave-one-participant-out con búsqueda anidada, comparando Random Forest, XGBoost y SVR para probar generalización a sujetos no vistos.",
    ],
  },
];

const projectsEs: CvProject[] = [
  {
    name: "ReflexIA — SAP Innoweeks 2026 (1.er lugar general)",
    stack: cvProjects[0].stack,
    bullets: [
      "Construí el núcleo de IA de un flujo de aprobación nativo de BTP para Tecmilenio en un sprint de cinco semanas contra cinco equipos de Brasil: microservicio Gen AI, herramientas MCP, GraphRAG en HANA Cloud y una UI de voz/chat estilo Joule.",
      "Resultado validado por la universidad: $3.9M ahorrados al año, 3,750 horas devueltas a educadores, financiamiento equivalente a 518 becas al año. También Best Pitch y Best Popular Support.",
    ],
  },
  {
    name: "Plataforma de mantenimiento predictivo — Remaining Useful Life",
    stack: cvProjects[1].stack,
    link: cvProjects[1].link,
    bullets: [
      "Predije la vida útil restante de turbofán en NASA C-MAPSS a 16.74 ciclos de RMSE de test, 12.33 MAE y R² 0.825, con SHAP exponiendo el sensor que mueve cada predicción.",
      "Lo serví vía FastAPI detrás de un dashboard de flota Streamlit, más una capa multi-agente LangGraph que responde preguntas en lenguaje natural y emite briefings en PDF.",
    ],
  },
  {
    name: "Asistente personal de investigación — Retrieval-Augmented Generation",
    stack: cvProjects[2].stack,
    link: cvProjects[2].link,
    bullets: [
      "Construí pregunta-respuesta sobre documentos que parte, embede y recupera vía MultiQueryRetriever, anclando cada respuesta de GPT-4o en ChromaDB y devolviendo el fragmento fuente.",
      "Indexé un corpus de 149 segmentos y eliminé respuestas sin fuente al hacer de la cita un requisito duro del contrato de respuesta.",
    ],
  },
  {
    name: "Clasificación de riesgo cardiovascular — ML clínico sin fugas",
    stack: cvProjects[3].stack,
    link: cvProjects[3].link,
    bullets: [
      "Clasifiqué enfermedad coronaria en 920 pacientes de cuatro sitios a 0.90 ROC-AUC de test, 87.3% recall y 0.85 F1, afinando el umbral por recall porque un caso perdido cuesta más que una falsa alarma.",
      "Evité fugas ajustando el ColumnTransformer dentro de la validación cruzada, y expuse una brecha de transportabilidad vía validación Leave-One-Site-Out (AUC medio 0.79, peor sitio 0.70).",
    ],
  },
  {
    name: "COAZON — compañero de salud cardíaca (en desarrollo)",
    stack: cvProjects[4].stack,
    bullets: [
      "Construyo una app bilingüe de cuidado cardíaco que convierte una receta en un plan vivo — recordatorios de medicación, registro guiado de presión con tendencias por zona clínica, un motor determinista de banderas rojas y un reporte PDF listo para el médico.",
      "Acoté la capa de IA para que estructure y resuma pero nunca diagnostique, recete ni altere una dosis, y la hice degradar a modo fully manual sin API key para que la app nunca dependa de que el modelo esté disponible.",
    ],
  },
  {
    name: "Monitoreo de desempeño de motores — IoT industrial (1.er lugar, Tec Expo Ingenierías)",
    stack: cvProjects[5].stack,
    link: cvProjects[5].link,
    bullets: [
      "Gané primer lugar en Tec Expo Ingenierías al reingeniar un procedimiento de mantenimiento de planta existente en un sistema de monitoreo en vivo, perfilando un motor trifásico Sumitomo en cinco baselines de velocidad y un Haas Mini Mill a partir de trayectorias combinadas.",
      "Califiqué la salud de máquina 0–100 a partir de telemetría serial de vibración y temperatura con umbrales adaptativos específicos, manteniendo el diseño fully basado en reglas para que cada alarma remita a la estadística que la disparó; reconocimiento de Rockwell Automation por el trabajo de integración.",
    ],
  },
];

const skillsEs = [
  { label: "Lenguajes", items: cvSkills[0].items },
  { label: "Machine Learning", items: cvSkills[1].items },
  { label: "IA generativa y LLM", items: cvSkills[2].items },
  { label: "MLOps y despliegue", items: cvSkills[3].items },
  { label: "Datos, evaluación y dominio", items: cvSkills[4].items },
];

const educationEs = [
  {
    degree: "MSc Artificial Intelligence — Distinction",
    school: "University of Essex, Reino Unido",
    period: "2024 — 2025",
    notes: [
      "Tesis: Analysis of Heart Rate Variability using PPG signals to detect and predict emotions through Machine Learning. Materias: Machine Learning; Intelligent Systems and Robotics; Data Science and Decision Making; Neural Networks; Natural Language Engineering.",
    ],
  },
  {
    degree: "Ingeniería en Mecatrónica",
    school: "Tecnológico de Monterrey, México",
    period: "2021 — 2025",
    notes: ["Materias: sistemas de control, automatización industrial, diseño de robots, manufactura."],
  },
  {
    degree: "Machine Learning Specialization",
    school: "DeepLearning.AI & Stanford Online",
    period: "sep 2024",
    notes: [
      "Aprendizaje supervisado, redes neuronales y ensembles, aprendizaje no supervisado, recommenders y reinforcement learning.",
    ],
  },
];

const awardsEs = [
  "SAP Certified Associate — SAP Generative AI Developer (2026)",
  "SAP Innoweeks 2026 — 1.er lugar como AI Developer del equipo ganador de SAP Labs Latin America (Monterrey); Best Pitch, Best Popular Support (primer equipo mexicano en ganar)",
  "1.er lugar — Tec Expo Ingenierías, Tecnológico de Monterrey (2025)",
  "Rockwell Automation Integration Recognition — Tec de Monterrey (2025)",
];

const certsEs: CvCertGroup[] = [
  {
    group: "Profesional",
    items: [
      "SQL for Data Science with Python — IBM (2026)",
      "Google Analytics Certification — Google (2025)",
      "GA4 Data and Reports — Google (2025)",
    ],
  },
  {
    group: "Cursos",
    items: [
      "ML Web App with Streamlit and Python — Coursera (2025)",
      "Breast Cancer Prediction Using ML — Coursera (2025)",
      "Introduction to Generative AI — Google Cloud (2024)",
      "AI For Everyone — DeepLearning.AI (2024)",
      "Intro to Machine Learning — Kaggle (2024)",
      "Python — Kaggle (2023)",
      "CS50x: Introduction to Computer Science — Harvard (2022)",
      "2023 NanoLab — MIT / Tec-MIT (2023)",
      "MATLAB Onramp — MathWorks (2022)",
    ],
  },
  {
    group: "Adicional",
    items: [
      "QPR Suicide Prevention Gatekeeper — Tec de Monterrey (2022)",
    ],
  },
];

export function getResume(locale: Locale) {
  if (locale === "es") {
    return {
      summary: summaryEs,
      roles: rolesEs,
      projects: projectsEs,
      skills: skillsEs,
      education: educationEs,
      awards: awardsEs,
      certs: certsEs,
      spoken: "Español (nativo), inglés (profesional), alemán (básico)",
    };
  }
  return {
    summary: cvSummary,
    roles: cvRoles,
    projects: cvProjects,
    skills: cvSkills,
    education: cvEducation,
    awards: cvAwards,
    certs: cvCerts,
    spoken: cvSpokenLanguages,
  };
}

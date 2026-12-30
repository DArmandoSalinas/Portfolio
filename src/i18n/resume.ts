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
  "Machine Learning & Artificial Intelligence Engineer en SAP (Global Cloud Operations) construyendo plataformas de análisis de causa raíz de incidentes en producción sobre SAP BTP con LLMs, agentes de IA y pipelines empresariales multifuente con equipos en Alemania y EE.UU. MSc Artificial Intelligence con Distinction (University of Essex) e Ingeniería en Mecatrónica (Tecnológico de Monterrey). 1.er lugar en SAP Innoweeks 2026 ($3.9M de impacto validado), 5 reconocimientos internos de SAP (2026) y Founder & Developer en solitario de ARMATUS, coach de entrenamiento iOS con IA generativa en producción.";

const rolesEs: CvRole[] = [
  {
    title: "Machine Learning & Artificial Intelligence Engineer",
    org: "SAP (Global Cloud Operations)",
    period: "ene 2026 — Actualidad",
    location: "Monterrey, México (colaboración con equipos en Alemania y EE.UU.)",
    bullets: [
      "Construyo y opero plataformas de análisis de causa raíz (RCA) de incidentes con IA sobre SAP BTP, extrayendo datos empresariales multifuente y preprocesándolos con LLMs y agentes de IA en SAP Business AI, SAP AI Core, SAP AI Launchpad y SAP Generative AI Hub para entregar salidas estructuradas y acortar el tiempo de investigación para Problem Managers y equipos internos de SAP.",
      "Recibí 5 reconocimientos internos de SAP en 2026 y la certificación SAP Certified Associate — Generative AI Developer por entrega de ingeniería GenAI en producción con equipos globales de Alemania y EE.UU.",
      "Gané 1.er lugar general, Best Pitch y Best Popular Support en SAP Innoweeks 2026 (primer equipo mexicano en ganar, sprint de 14 personas en Monterrey vs. 5 equipos de Brasil) al construir ReflexIA para Tecmilenio — validado en $3.9M de ahorro anual y 3,750 horas devueltas a educadores (equivalentes a 518 becas estudiantiles al año).",
    ],
  },
  {
    title: "Fundador y Desarrollador",
    org: "ARMATUS (armatus.app)",
    period: "may 2026 — Actualidad",
    location: "Monterrey, México",
    bullets: [
      "Fundé, diseñé y lancé en solitario un coach de entrenamiento iOS bilingüe (EN/ES) con IA generativa en producción usando React Native (Expo), TypeScript, FastAPI, PostgreSQL (SQLAlchemy/Alembic), Railway y EAS con CI automatizado (pytest + tsc).",
      "Diseñé un protocolo cerrado de cinco etapas (calibrar, planear, adaptar, ejecutar, evolucionar) con una API de streaming que convierte el perfil del atleta, series registradas, PRs, fatiga acumulada y señales diarias de readiness (energía, sueño, tiempo) en un plan semanal dosificado con justificación explícita.",
      "Modelé las sesiones de resistencia como carga sistémica real para autoajustar el volumen de fuerza bajo un techo de recuperación, operando toda la superficie del producto de extremo a extremo.",
    ],
  },
  {
    title: "Data & AI Trainee",
    org: "Interius",
    period: "sep 2025 — dic 2025",
    location: "San Pedro Garza García, N.L., México",
    bullets: [
      "Entregué MVPs de IA de punta a punta: definición del problema, ingeniería de features, entrenamiento, evaluación y despliegue en nube.",
      "Construí segmentación multidimensional de contactos por engagement, geografía y actividad de canal para habilitar outreach personalizado.",
      "Desplegué herramientas de diagnóstico de carga y eficiencia como servicios contenerizados en Docker + Streamlit sobre Google Cloud Run para autoservicio de stakeholders.",
    ],
  },
  {
    title: "Investigador de IA",
    org: "University of Essex",
    period: "nov 2024 — sep 2025",
    location: "Colchester, Reino Unido",
    bullets: [
      "Construí un pipeline de ML de punta a punta para reconocimiento continuo de emociones a partir de señales PPG en 62 participantes, alcanzando Pearson r = 0.5975 y RMSE 0.154 en arousal continuo — superando el r ≈ 0.40 reportado en literatura comparable solo con PPG.",
      "Diseñé más de 30 features de HRV en dominios de tiempo, frecuencia (Welch PSD) y Poincaré no lineal con filtrado Butterworth, extracción IBI y normalización por línea base por sujeto.",
      "Validé generalización a sujetos no vistos mediante validación cruzada leave-one-participant-out (LOPO) con búsqueda anidada comparando Random Forest, XGBoost y SVR.",
    ],
  },
];

const projectsEs: CvProject[] = [
  {
    name: "ReflexIA — Flujo empresarial de aprobaciones con GenAI (1.er lugar, SAP Innoweeks 2026)",
    stack: cvProjects[0].stack,
    bullets: [
      "Construí el núcleo de IA de un flujo de aprobaciones nativo en SAP BTP para Tecmilenio en un sprint de 5 semanas: microservicio GenAI con ElevenLabs (STT/TTS/voz a voz), servidor MCP, GraphRAG en SAP HANA Cloud y UI voz/chat estilo Joule en SAPUI5 TypeScript.",
      "Reemplazó un stack de 14 años en 5+ plataformas con impacto validado por la universidad: $3.9M de ahorro anual, 3,750 horas devueltas a educadores y financiamiento equivalente a 518 becas/año; 1.er lugar general, Best Pitch y Best Popular Support.",
    ],
  },
  {
    name: "Engines Health Monitor — Plataforma de mantenimiento predictivo y agentes RUL",
    stack: cvProjects[1].stack,
    link: cvProjects[1].link,
    bullets: [
      "Predije vida útil restante (RUL) en una flota de 100 motores turbofán en NASA C-MAPSS con RMSE 16.74 ciclos, MAE 12.33 y R² 0.825, exponiendo sensores críticos con SHAP.",
      "Desplegué inferencia FastAPI y dashboard Streamlit en Google Cloud Run (Docker + MLflow), integrados con un pipeline multi-agente de 4 agentes en LangGraph y analista GPT-4o-mini que genera reportes PDF.",
    ],
  },
  {
    name: "Motor Performance Monitoring — Sistema IoT industrial (1.er lugar, Tec Expo Ingenierías)",
    stack: cvProjects[2].stack,
    link: cvProjects[2].link,
    bullets: [
      "Gané 1.er lugar en Tec Expo Ingenierías y reconocimiento de integración por Rockwell Automation al reingeniar mantenimiento preventivo en vivo para un motor trifásico Sumitomo (5 baselines de velocidad: 50%–100%) y una fresadora Haas Mini Mill.",
      "Califiqué salud de máquina 0–100 con telemetría serial de vibración y temperatura y umbrales estadísticos adaptativos totalmente interpretables.",
    ],
  },
  {
    name: "Personal Research Assistant — Pipeline RAG con citas obligatorias",
    stack: cvProjects[3].stack,
    link: cvProjects[3].link,
    bullets: [
      "Construí Q&A sobre PDFs combinando chunking, embeddings de OpenAI, búsqueda vectorial en ChromaDB y LangChain MultiQueryRetriever para fundamentar respuestas de GPT-4o.",
      "Indexé un corpus de 149 segmentos y eliminé respuestas sin fuente imponiendo citas obligatorias como regla estricta del contrato de respuesta.",
    ],
  },
  {
    name: "Cardiovascular Risk Classification — ML clínico sin fugas",
    stack: cvProjects[4].stack,
    link: cvProjects[4].link,
    bullets: [
      "Clasifiqué enfermedad coronaria en 920 pacientes de cuatro sitios clínicos con 0.90 ROC-AUC de test, 87.3% recall y 0.85 F1, optimizando el umbral para minimizar falsos negativos.",
      "Evité fugas de datos ajustando ColumnTransformer dentro de la validación cruzada y cuantifiqué la brecha entre sitios vía Leave-One-Site-Out (AUC medio 0.79, peor sitio 0.70).",
    ],
  },
];

const skillsEs = [
  { label: "Lenguajes", items: cvSkills[0].items },
  { label: "IA Generativa y LLMs", items: cvSkills[1].items },
  { label: "Machine Learning y Eval", items: cvSkills[2].items },
  { label: "MLOps, Cloud y Backend", items: cvSkills[3].items },
  { label: "Robótica, Señales y Datos", items: cvSkills[4].items },
];

const educationEs = [
  {
    degree: "MSc Artificial Intelligence — Distinction",
    school: "University of Essex, Reino Unido",
    period: "09/2024 – 12/2025",
    notes: [
      "Tesis: Analysis of Heart Rate Variability using PPG signals to detect and predict emotions through Machine Learning. Materias: Machine Learning; Intelligent Systems and Robotics; Neural Networks; Natural Language Engineering; Data Science and Decision Making.",
    ],
  },
  {
    degree: "Ingeniería en Mecatrónica",
    school: "Tecnológico de Monterrey, México",
    period: "07/2021 – 12/2025",
    notes: ["Materias: sistemas de control, automatización industrial, diseño de robots, instrumentación y manufactura."],
  },
];

const awardsEs = [
  "SAP Certified Associate — Generative AI Developer (2026)",
  "5 Reconocimientos Internos de SAP — entrega de ingeniería en Global Cloud Operations (2026)",
  "SAP Innoweeks 2026 — 1.er lugar general, Best Pitch y Best Popular Support (primer equipo mexicano en ganar)",
  "1.er lugar — Tec Expo Ingenierías, Tecnológico de Monterrey (2025) y reconocimiento de integración por Rockwell Automation (2025)",
];

const certsEs: CvCertGroup[] = [
  {
    group: "Certificaciones",
    items: [
      "Machine Learning Specialization — DeepLearning.AI & Stanford Online (2024)",
      "Databases and SQL for Data Science with Python — IBM (2026)",
      "CS50x: Introduction to Computer Science — Harvard (2022)",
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

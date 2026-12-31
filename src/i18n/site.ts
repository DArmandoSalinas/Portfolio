import type { Locale } from "./config";

export type SiteCopy = {
  role: string;
  bio: readonly [string, string];
  workAuth: string;
  languages: { name: "Spanish" | "English" | "German"; level: "Native" | "Professional" | "Basic" }[];
  proof: { label: string; detail: string; meta: string }[];
};

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    role: "Machine Learning & Artificial Intelligence Engineer",
    bio: [
      "I build AI systems end to end: LLMs, AI agents, and machine-learning models, plus the APIs, MCP servers, interfaces, and cloud they run on.",
      "I studied mechatronics at Tecnológico de Monterrey and an MSc in Artificial Intelligence with Distinction at Essex. I work on Generative AI at SAP — 1st place at Innoweeks 2026 — and I founded ARMATUS, a training coach on iOS.",
    ],
    workAuth: "Open to US and Canada roles — TN (USMCA) and CUSMA eligible",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Professional" },
      { name: "German", level: "Basic" },
    ],
    proof: [
      { label: "SAP Innoweeks", detail: "1st place overall · first Mexican team", meta: "2026" },
      { label: "ARMATUS", detail: "Founder · shipped on iOS", meta: "Current" },
      { label: "MSc Artificial Intelligence", detail: "University of Essex", meta: "Distinction" },
      { label: "Monterrey, MX", detail: "Open to roles and project work", meta: "TN (USMCA) & CUSMA" },
    ],
  },
  es: {
    role: "Machine Learning & Artificial Intelligence Engineer",
    bio: [
      "Construyo sistemas de IA de punta a punta: LLMs, agentes de IA y modelos de machine learning, junto con las APIs, servidores MCP, interfaces y la nube donde corren.",
      "Estudié mecatrónica en el Tecnológico de Monterrey y un MSc in Artificial Intelligence with Distinction en Essex. Trabajo en IA generativa en SAP — 1.er lugar en Innoweeks 2026 — y fundé ARMATUS, un coach de entrenamiento en iOS.",
    ],
    workAuth: "Abierto a roles en EE. UU. y Canadá — elegible a TN (T-MEC) y CUSMA",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Professional" },
      { name: "German", level: "Basic" },
    ],
    proof: [
      { label: "SAP Innoweeks", detail: "1.er lugar general · primer equipo mexicano", meta: "2026" },
      { label: "ARMATUS", detail: "Founder · publicado en iOS", meta: "Actual" },
      { label: "MSc Artificial Intelligence", detail: "University of Essex", meta: "Distinction" },
      { label: "Monterrey, MX", detail: "Abierto a roles y proyectos", meta: "TN (T-MEC) y CUSMA" },
    ],
  },
};

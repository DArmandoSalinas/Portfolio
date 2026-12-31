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
      "I build LLM and agent systems for incident root-cause analysis at SAP.",
      "MSc Artificial Intelligence with Distinction, University of Essex; B.Sc. Mechatronics Engineering, Tecnológico de Monterrey; 1st place at SAP Innoweeks 2026; Founder & Developer of ARMATUS, a production iOS AI training coach.",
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
      "Construyo sistemas de LLMs y agentes para el análisis de causa raíz de incidentes en SAP.",
      "MSc Artificial Intelligence con Distinction, University of Essex; Ingeniería en Mecatrónica, Tecnológico de Monterrey; 1.er lugar en SAP Innoweeks 2026; Fundador y Desarrollador de ARMATUS, un coach de entrenamiento con IA en iOS en producción.",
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

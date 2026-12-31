import { courseworkSkills, stack, type StackGroup } from "@/data/stack";
import type { Locale } from "./config";

const stackEs: StackGroup[] = [
  { label: "Lenguajes", items: stack[0].items },
  { label: "Machine learning", items: stack[1].items },
  { label: "LLM", items: stack[2].items },
  { label: "Entrega", items: stack[3].items },
  {
    label: "Dominio",
    items: [
      "Procesamiento de señales",
      "Robótica · PID · control difuso",
      "Equidad en salud",
      "Mantenimiento predictivo",
    ],
  },
];

const courseworkEs: StackGroup[] = [
  {
    label: "Machine learning y deep learning",
    items: [
      "Aprendizaje supervisado",
      "Aprendizaje no supervisado",
      "Arquitectura de redes neuronales",
      "Ingeniería de features",
      "Ajuste y evaluación de modelos",
      "Interpretación de modelos",
    ],
  },
  {
    label: "IA generativa y LLMs",
    items: ["Desarrollo de IA generativa", "IA responsable", "Gobernanza de IA"],
  },
  {
    label: "Datos y SQL",
    items: [
      "SQL",
      "Limpieza y preparación de datos",
      "Modelado de datos",
      "Pipelines ETL",
      "Análisis exploratorio",
      "Modelado estadístico",
      "Pronóstico",
    ],
  },
  {
    label: "Cloud y MLOps",
    items: ["Operaciones en la nube", "Integración de APIs", "Ciclo de vida de machine learning"],
  },
];

export const stackByLocale: Record<Locale, StackGroup[]> = { en: stack, es: stackEs };
export const courseworkByLocale: Record<Locale, StackGroup[]> = {
  en: courseworkSkills,
  es: courseworkEs,
};

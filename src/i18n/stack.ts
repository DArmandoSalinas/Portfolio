import { stack, type StackGroup } from "@/data/stack";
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

export const stackByLocale: Record<Locale, StackGroup[]> = { en: stack, es: stackEs };

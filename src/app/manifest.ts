import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.shortName,
    description:
      "AI/ML Engineer portfolio for Diego Armando Salinas Lugo — Machine Learning & Artificial Intelligence Engineer.",
    start_url: "/",
    display: "browser",
    background_color: "#f4f5f7",
    theme_color: "#e2e4e8",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/icon.png", sizes: "1024x1024", type: "image/png" },
    ],
  };
}

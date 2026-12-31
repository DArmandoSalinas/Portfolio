export const site = {
  name: "Diego Armando Salinas Lugo",
  shortName: "Diego Salinas",
  displayName: "Diego Armando Salinas",
  role: "Machine Learning & Artificial Intelligence Engineer",
  nameLines: ["Diego Armando", "Salinas"],
  /**
   * Two beats: what ships, then the path that made it possible.
   */
  bio: [
    "I build AI-powered incident root cause analysis platforms on SAP BTP for Problem Managers and internal SAP teams.",
    "Multi-source data extraction, preprocessing, LLMs, and AI agents — with an MSc in Artificial Intelligence (Distinction, University of Essex), Mechatronics Engineering from Tecnológico de Monterrey, 1st place at SAP Innoweeks 2026, and ARMATUS, a production iOS AI training coach I founded.",
  ],
  location: "Monterrey, MX",
  workAuth: "Open to US and Canada roles — TN (USMCA) and CUSMA eligible",
  email: "salinas.diegoarmando03@gmail.com",
  phone: "+52 81 1988 3223",
  phoneHref: "+528119883223",
  url: "https://www.diegoarmandosalinas.site",
  links: {
    github: "https://github.com/DArmandoSalinas",
    linkedin: "https://www.linkedin.com/in/diego-armando-salinas-062599248",
    armatus: "https://www.armatus.app/",
    armatusCoach: "https://armatus-web-coach.vercel.app",
  },
  cv: "/resume/Diego-Armando-Salinas-Lugo-CV.pdf",
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "German", level: "Basic" },
  ],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ],
  proof: [
    { label: "SAP Innoweeks", detail: "1st place overall · first Mexican team", meta: "2026" },
    { label: "ARMATUS", detail: "Founder · shipped on iOS", meta: "Current" },
    { label: "MSc Artificial Intelligence", detail: "University of Essex", meta: "Distinction" },
    { label: "Monterrey, MX", detail: "Open to roles and project work", meta: "TN (USMCA) & CUSMA" },
  ],
} as const;

export type Site = typeof site;

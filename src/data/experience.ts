export type Role = {
  num: string;
  title: string;
  org: string;
  orgUrl?: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  tags: string[];
  current?: boolean;
};

export const experience: Role[] = [
  {
    num: "01",
    title: "AI Developer / Machine Learning & AI Engineer",
    org: "SAP",
    period: "Jan 2026 — Present",
    location: "SAP Labs Latin America, Monterrey",
    current: true,
    summary:
      "I build and operate AI-powered incident Root Cause Analysis platforms on SAP BTP at SAP Labs Latin America, Monterrey. Incident data from multiple enterprise sources is extracted, preprocessed, and reasoned over with LLMs and AI agents so Problem Managers and internal SAP teams get clear, actionable root-cause outputs.",
    points: [
      "I collect and extract incident data from multiple enterprise sources, then run preprocessing pipelines with AI tools, LLMs, and AI agents on SAP Business AI, AI Core, AI Launchpad, and Generative AI Hub.",
      "The platforms deliver root-cause analysis for Problem Managers and internal SAP engineering and operations teams, significantly reducing incident investigation and analysis turnaround times.",
      "Supporting highlight: at SAP Innoweeks 2026 our 14-person team took 1st place overall, Best Pitch, and Best Popular Support — the first Mexican team to win. On ReflexIA I built the Gen AI microservice (speech-to-text, TTS, and voice-to-voice), an MCP tool server, GraphRAG on SAP HANA Cloud, and the Joule-style SAPUI5 TypeScript UI.",
      "Tecmilenio validated replacing a 14-year-old, 5+ platform budget-approval stack: $3.9M saved annually, 3,750 hours returned to educators, enough to fund 518 student scholarships a year.",
    ],
    tags: ["Root Cause Analysis", "SAP BTP", "LLMs", "AI agents", "Generative AI Hub"],
  },
  {
    num: "02",
    title: "Founder & Developer",
    org: "ARMATUS",
    orgUrl: "https://www.armatus.app/",
    period: "May 2026 — Present",
    current: true,
    summary:
      "I founded a consumer GenAI iOS coach that architects the training week instead of serving a template.",
    points: [
      "Deep onboarding — goals, equipment, injuries, history, lifestyle — becomes the athlete model.",
      "Daily signals (energy, sleep, time) and logged sessions rebuild the plan from evidence.",
      "Overload map, readiness ceiling before load, technique standards; hybrid sport counted as real fatigue.",
      "Production mobile app plus streaming API for structured plan generation.",
    ],
    tags: ["Founder", "iOS", "GenAI", "Production API", "TypeScript"],
  },
  {
    num: "03",
    title: "Data & AI Trainee",
    org: "Interius",
    period: "Sep 2025 — Dec 2025",
    location: "San Pedro Garza García, NL",
    summary:
      "I took AI ideas to working MVPs — strategy, analysis, feature engineering, training, evaluation and deployment.",
    points: [
      "I built advanced contact segmentation to sharpen engagement strategy.",
      "I shipped workload and efficiency diagnostics built for decision-making, not dashboards.",
      "I deployed them as containerized Streamlit services on Google Cloud Run.",
    ],
    tags: ["Clustering", "Streamlit", "Docker", "Cloud Run"],
  },
  {
    num: "04",
    title: "AI Student Researcher",
    org: "University of Essex",
    period: "Nov 2024 — Sep 2025",
    location: "Colchester, UK",
    summary:
      "I built end-to-end machine learning for emotion recognition from HRV features derived from PPG signals.",
    points: [
      "Butterworth filtering, IBI extraction, and time / frequency / non-linear HRV features.",
      "Leave-one-participant-out and leave-one-group-out validation across 62 participants.",
      "Model comparison — Random Forest, XGBoost, SVR — for continuous arousal regression.",
    ],
    tags: ["Signal processing", "HRV", "LOPO", "Neuromarketing"],
  },
];

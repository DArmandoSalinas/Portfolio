/**
 * CV content, structured for ATS parsing first and human scanning second.
 *
 * Rules applied throughout:
 *  - Standard section headings (Professional Summary / Technical Skills /
 *    Professional Experience / Selected Projects / Education /
 *    Awards & Certifications) so parsers map fields correctly.
 *  - Single column, no tables, no text boxes, no graphics.
 *  - Bullets follow X-Y-Z: accomplished [X] measured by [Y] by doing [Z].
 *  - Zero invented metrics; all facts verified against portfolio and GitHub.
 *  - Keyword clusters aligned with US/Canada AI/ML, GenAI/LLM, and Robotics-AI JDs.
 */

export const cvSummary =
  "Machine Learning & Artificial Intelligence Engineer at SAP (Global Cloud Operations) building production incident Root Cause Analysis platforms on SAP BTP with LLMs, AI agents, and multi-source enterprise data pipelines across Germany and US teams. MSc Artificial Intelligence with Distinction (University of Essex) and B.Sc. Mechatronics Engineering (Tecnológico de Monterrey). 1st place at SAP Innoweeks 2026 ($3.9M validated impact), 5 SAP internal recognition awards (2026), and solo Founder & Developer of ARMATUS, a shipped iOS GenAI training coach.";

export type CvRole = {
  title: string;
  org: string;
  period: string;
  location?: string;
  bullets: string[];
};

export const cvRoles: CvRole[] = [
  {
    title: "Machine Learning & Artificial Intelligence Engineer",
    org: "SAP (Global Cloud Operations)",
    period: "Jan 2026 — Present",
    location: "Monterrey, Mexico (collaborating with Germany & US teams)",
    bullets: [
      "Build and operate AI-powered incident Root Cause Analysis (RCA) platforms on SAP BTP, extracting multi-source enterprise incident data and preprocessing it with LLMs and AI agents on SAP Business AI, SAP AI Core, SAP AI Launchpad, and SAP Generative AI Hub to deliver structured root-cause outputs and shorten investigation time for Problem Managers and internal SAP teams.",
      "Earned 5 SAP internal recognition awards in 2026 and the SAP Certified Associate — Generative AI Developer credential for production GenAI engineering delivery across cross-border Germany and US operations teams.",
      "Won 1st place overall, Best Pitch, and Best Popular Support at SAP Innoweeks 2026 (first Mexican winning team, 14-person Monterrey sprint vs. 5 Brazilian teams) by co-building ReflexIA for Tecmilenio — validated at $3.9M annual savings and 3,750 educator hours returned (equivalent to 518 student scholarships/year).",
    ],
  },
  {
    title: "Founder & Developer",
    org: "ARMATUS (armatus.app)",
    period: "May 2026 — Present",
    location: "Monterrey, Mexico",
    bullets: [
      "Founded, architected, and shipped solo a production bilingual (EN/ES) iOS generative-AI training coach using React Native (Expo), TypeScript, FastAPI, PostgreSQL (SQLAlchemy/Alembic), Railway, and EAS with automated CI (pytest + tsc).",
      "Designed a closed five-stage protocol (calibrate, plan, adapt, execute, evolve) backed by a streaming API that converts athlete profiles, logged sets, PRs, accumulated fatigue, and daily readiness signals (energy, sleep, time) into a dosed weekly training plan with explicit rationale.",
      "Modeled endurance sessions as real systemic load so strength volume auto-adjusts behind a readiness ceiling, owning the full product surface end to end from mobile client to backend API.",
    ],
  },
  {
    title: "Data & AI Trainee",
    org: "Interius",
    period: "Sep 2025 — Dec 2025",
    location: "San Pedro Garza García, NL, Mexico",
    bullets: [
      "Delivered end-to-end AI MVPs across problem framing, feature engineering, model training, evaluation, and cloud deployment.",
      "Built multi-dimensional contact segmentation across engagement, geography, and channel activity, converting flat contact lists into targetable cohorts for personalized outreach.",
      "Shipped workload and efficiency diagnostic tools as containerized Docker + Streamlit services on Google Cloud Run for self-serve stakeholder access.",
    ],
  },
  {
    title: "AI Researcher",
    org: "University of Essex",
    period: "Nov 2024 — Sep 2025",
    location: "Colchester, United Kingdom",
    bullets: [
      "Built an end-to-end continuous emotion-recognition ML pipeline from raw PPG signals across 62 participants, achieving Pearson r = 0.5975 and RMSE 0.154 for continuous arousal — outperforming the r ≈ 0.40 reported in comparable PPG-only literature.",
      "Engineered 30+ HRV features across time, frequency (Welch PSD), and non-linear Poincaré domains using Butterworth filtering, IBI extraction, and per-subject baseline normalization.",
      "Validated unseen-subject generalization under leave-one-participant-out (LOPO) cross-validation with nested hyperparameter search across Random Forest, XGBoost, and Support Vector Regression (SVR).",
    ],
  },
];

export type CvProject = {
  name: string;
  stack: string;
  bullets: string[];
  link?: string;
};

export const cvProjects: CvProject[] = [
  {
    name: "ReflexIA — Enterprise GenAI Approval Workflow (1st Place, SAP Innoweeks 2026)",
    stack: "SAP BTP, SAP HANA Cloud, GraphRAG, Model Context Protocol (MCP), ElevenLabs, FastAPI, Redis, SAPUI5, TypeScript",
    bullets: [
      "Built the AI core of a BTP-native budget-approval workflow for Tecmilenio in a 5-week sprint: ElevenLabs STT/TTS/voice-to-voice Gen AI microservice, MCP tool server, GraphRAG over SAP HANA Cloud, and a Joule-style SAPUI5 TypeScript voice/chat UI.",
      "Replaced a 14-year-old 5+ platform approval stack with university-validated outcomes: $3.9M annual savings, 3,750 educator hours returned, and funding equivalent to 518 student scholarships/year; won 1st Place Overall, Best Pitch, and Best Popular Support.",
    ],
  },
  {
    name: "Engines Health Monitor — Predictive Maintenance & Multi-Agent RUL Platform",
    stack: "Python, XGBoost, SHAP, FastAPI, LangGraph, OpenAI GPT-4o-mini, Streamlit, MLflow, Docker, Google Cloud Run",
    link: "github.com/DArmandoSalinas/predictive-maintenance-rul",
    bullets: [
      "Predicted Remaining Useful Life (RUL) across a 100-engine turbofan fleet on NASA C-MAPSS at 16.74-cycle test RMSE, 12.33 MAE, and 0.825 R², exposing per-sensor failure drivers with SHAP explainability.",
      "Deployed a FastAPI inference service and Streamlit fleet dashboard on Google Cloud Run (Docker + MLflow), paired with a 4-agent LangGraph diagnostic pipeline and GPT-4o-mini tool-calling analyst emitting downloadable PDF maintenance briefings.",
    ],
  },
  {
    name: "Motor Performance Monitoring — Industrial IoT (1st Place, Tec Expo)",
    stack: "Python, Signal Processing, Serial Telemetry, Adaptive Statistical Thresholding, Streamlit",
    link: "github.com/DArmandoSalinas/Motor-performance-prediction",
    bullets: [
      "Won 1st place at Tec Expo Ingenierías and earned Rockwell Automation integration recognition by re-engineering a plant maintenance procedure into a live preventive monitoring system for a Sumitomo 3-phase induction motor (5 speed baselines: 50%–100%) and a Haas Mini Mill.",
      "Scored machine health 0–100 from threaded serial vibration and temperature telemetry with machine-specific adaptive thresholds, keeping alerts fully interpretable and traceable to the firing statistic.",
    ],
  },
  {
    name: "Personal Research Assistant — Citation-Enforced RAG Pipeline",
    stack: "Python, FastAPI, LangChain, ChromaDB, OpenAI GPT-4o, text-embedding-3-small, Streamlit, PyPDF",
    link: "github.com/DArmandoSalinas/RAG",
    bullets: [
      "Engineered a PDF document Q&A pipeline combining chunking, OpenAI embeddings, ChromaDB vector search, and LangChain MultiQueryRetriever to ground GPT-4o answers in retrieved evidence.",
      "Indexed a 149-segment corpus and eliminated unsourced responses by enforcing mandatory source-snippet citations as a hard response-contract guardrail.",
    ],
  },
  {
    name: "Cardiovascular Risk Classification — Leak-Free Clinical ML",
    stack: "Python, scikit-learn, HistGradientBoosting, ColumnTransformer, SHAP, LIME",
    link: "github.com/DArmandoSalinas/HeartDisease-Predictor",
    bullets: [
      "Classified coronary artery disease across 920 patients from four clinical sites at 0.90 test ROC-AUC, 87.3% recall, and 0.85 F1, tuning the decision threshold for recall to minimize missed diagnoses.",
      "Prevented data leakage by fitting ColumnTransformer strictly inside cross-validation and quantified cross-site transportability gaps via Leave-One-Site-Out (LOSO) validation (mean AUC 0.79, worst site 0.70).",
    ],
  },
];

export const cvSkills = [
  {
    label: "Languages",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "C", "MATLAB"],
  },
  {
    label: "Generative AI & LLMs",
    items: [
      "LLMs",
      "Retrieval-Augmented Generation (RAG)",
      "GraphRAG",
      "AI Agents & Multi-Agent Systems",
      "Model Context Protocol (MCP)",
      "LangChain",
      "LangGraph",
      "OpenAI API (GPT-4o)",
      "ElevenLabs",
      "Vector Databases (ChromaDB)",
      "Embeddings",
      "Prompt Engineering",
      "Streaming APIs",
      "AI Guardrails",
      "SAP Business AI",
      "SAP AI Core",
      "SAP AI Launchpad",
      "SAP Generative AI Hub",
    ],
  },
  {
    label: "Machine Learning & Eval",
    items: [
      "scikit-learn",
      "XGBoost",
      "TensorFlow",
      "Keras",
      "Random Forest",
      "Gradient Boosting",
      "SVR",
      "Neural Networks",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "Cross-Validation (LOPO, LOSO, k-fold)",
      "Explainable AI (SHAP, LIME)",
      "ROC-AUC / F1 / RMSE / MAE / R²",
      "Fairness Analysis",
    ],
  },
  {
    label: "MLOps, Cloud & Backend",
    items: [
      "FastAPI",
      "REST APIs",
      "Docker",
      "Google Cloud Run (GCP)",
      "MLflow",
      "CI/CD (pytest, GitHub)",
      "Git",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Redis",
      "SAP BTP",
      "SAP HANA Cloud",
      "React Native (Expo)",
      "Streamlit",
      "Flask",
      "SAPUI5",
      "Vercel",
      "Railway",
    ],
  },
  {
    label: "Robotics, Signal & Data",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "NeuroKit2",
      "Signal Processing (Butterworth, Welch PSD, PPG/HRV, Vibration)",
      "Time-Series Forecasting",
      "Predictive Maintenance",
      "Industrial IoT",
      "Robotics & Control (ROS, PID, Fuzzy Logic)",
      "Industrial Automation",
      "Clinical ML",
    ],
  },
];

export const cvEducation = [
  {
    degree: "MSc Artificial Intelligence — Distinction",
    school: "University of Essex, United Kingdom",
    period: "09/2024 – 12/2025",
    notes: [
      "Thesis: Analysis of Heart Rate Variability using PPG signals to detect and predict emotions through Machine Learning. Modules: Machine Learning; Intelligent Systems and Robotics; Neural Networks; Natural Language Engineering; Data Science and Decision Making.",
    ],
  },
  {
    degree: "B.Sc. Mechatronics Engineering",
    school: "Tecnológico de Monterrey, Mexico",
    period: "07/2021 – 12/2025",
    notes: [
      "Coursework: control systems, industrial automation, robot design, instrumentation, and manufacturing.",
    ],
  },
];

export const cvAwards = [
  "SAP Certified Associate — Generative AI Developer (2026)",
  "5 SAP Internal Recognition Awards — Global Cloud Operations engineering delivery (2026)",
  "SAP Innoweeks 2026 — 1st Place Overall, Best Pitch, Best Popular Support (first Mexican winning team)",
  "1st Place — Tec Expo Ingenierías, Tecnológico de Monterrey (2025) & Rockwell Automation Integration Recognition (2025)",
];

export type CvCertGroup = { group: string; items: string[] };

export const cvCerts: CvCertGroup[] = [
  {
    group: "Certifications",
    items: [
      "Machine Learning Specialization — DeepLearning.AI & Stanford Online (2024)",
      "Databases and SQL for Data Science with Python — IBM (2026)",
      "CS50x: Introduction to Computer Science — Harvard (2022)",
    ],
  },
];

export const cvSpokenLanguages = "Spanish (native), English (professional), German (basic)";

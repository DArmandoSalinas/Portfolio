export type StackGroup = { label: string; items: string[] };

export const stack: StackGroup[] = [
  { label: "Languages", items: ["Python", "SQL", "TypeScript / JavaScript", "MATLAB", "C"] },
  {
    label: "Machine learning",
    items: ["scikit-learn", "XGBoost", "TensorFlow / Keras", "SHAP", "LIME", "NeuroKit2"],
  },
  {
    label: "LLM",
    items: [
      "LangChain",
      "LangGraph",
      "OpenAI",
      "SAP generative AI hub",
      "MCP",
      "GraphRAG",
      "ElevenLabs",
      "ChromaDB",
    ],
  },
  {
    label: "Ship",
    items: [
      "FastAPI",
      "SAPUI5",
      "SAP HANA Cloud",
      "Redis",
      "Streamlit",
      "Flask",
      "Docker",
      "GCP Cloud Run",
      "Vercel",
      "Git",
      "MLflow",
    ],
  },
  {
    label: "Domain",
    items: [
      "Signal processing",
      "Robotics · PID · fuzzy control",
      "Healthcare fairness",
      "Predictive maintenance",
    ],
  },
];

/**
 * Skills named in completed coursework. Grouped for scanning.
 * Not a certificate list.
 */
export const courseworkSkills: StackGroup[] = [
  {
    label: "Machine learning & deep learning",
    items: [
      "Supervised learning",
      "Unsupervised learning",
      "Neural network architecture",
      "Feature engineering",
      "Model tuning and evaluation",
      "Model interpretation",
    ],
  },
  {
    label: "Generative AI & LLMs",
    items: ["Generative AI development", "Responsible AI", "AI governance"],
  },
  {
    label: "Data & SQL",
    items: [
      "SQL",
      "Data wrangling",
      "Data modeling",
      "ETL pipelines",
      "Exploratory data analysis",
      "Statistical modeling",
      "Forecasting",
    ],
  },
  {
    label: "Cloud & MLOps",
    items: ["Cloud operations", "API integration", "Machine learning lifecycle"],
  },
];

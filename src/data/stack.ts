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

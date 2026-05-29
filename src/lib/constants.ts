export const APP_NAME = "MyHome Compare Agent";

export const LEGAL_DISCLAIMER =
  "Data is based on candidate properties actively added by the user. AI results are for reference only and are not real estate, legal, or financial advice. Before buying, always confirm details with a licensed agent, lender, judicial scrivener, and other qualified professionals.";

export const DEFAULT_OLLAMA_MODEL = "qwen2.5:7b";

export const SUPPORTED_OLLAMA_MODELS = ["qwen2.5:0.5b", "qwen2.5:1.5b", "qwen2.5:3b", "qwen2.5:7b"] as const;

export const DEFAULT_WEIGHTS = {
  priceFit: 15,
  monthlyPayment: 15,
  commute: 15,
  lifestyle: 15,
  assetValue: 15,
  disasterRisk: 10,
  neighborhood: 10,
  maintenanceRisk: 5
} as const;

export const MAX_COMPARE_PROPERTIES = 5;
export const MAX_RAW_TEXT_LENGTH = 16000;

export const en = {
  nav: {
    dashboard: "Dashboard",
    addProperty: "Add Property",
    compare: "Compare",
    buyingProfile: "Buying Profile",
    reports: "Reports",
    settings: "Settings"
  },
  common: {
    unknown: "Not confirmed",
    retry: "Retry",
    save: "Save",
    saving: "Saving...",
    saved: "Saved",
    beta: "Beta",
    learnMore: "Learn more"
  },
  landing: {
    eyebrow: "A calmer way to compare homes in Japan",
    headline: "MyHome Compare Agent",
    body: "Turn candidate property URLs or pasted listing text into structured cards, then compare homes by budget, commute, lifestyle fit, loan pressure, disaster risk, and long-term value.",
    primaryCta: "Sign in to start",
    secondaryCta: "Open dashboard",
    compliance: "The MVP only processes individual candidate properties actively added by the user. It does not run bulk crawlers, bypass access controls, or publish third-party listing databases.",
    example: "Structured scores, risks, and agent questions appear as readable decision cards."
  },
  dashboard: {
    title: "Dashboard",
    subtitle: "Your workspace for saved properties, AI analysis, buying criteria, and comparison reports.",
    emptyTitle: "No properties yet",
    emptyBody: "Add your first candidate property by URL or pasted listing text. You can compare up to five homes after saving them.",
    preferenceCompletion: "Buying profile completion"
  },
  addProperty: {
    title: "Add Property",
    subtitle: "Add one user-selected property URL at a time. If the page cannot be fetched, paste the listing text and confirm the extracted fields before saving.",
    urlLabel: "Property URL",
    extract: "Extract",
    extracting: "Extracting property details",
    extractingBody: "Reading visible page text, applying source adapters, and preparing a structured preview.",
    fallbackTitle: "Paste listing text",
    fallbackBody: "Automatic fetch was not available. Paste the page text so the AI extractor can build a property card.",
    fallbackPlaceholder: "Paste listing text here...",
    previewReady: "Extraction preview is ready. Review and edit fields before saving."
  },
  property: {
    detailTitle: "Property Detail",
    monthlyPayment: "Monthly payment estimate",
    monthlyHelp: "Calculated from your Buying Profile assumptions when available.",
    publicData: "Public data enrichment",
    publicDataHelp: "MLIT data is optional. If the API key is missing, the app shows a safe fallback and keeps the workflow usable.",
    priceUnknown: "Price not confirmed",
    addressUnknown: "Address not confirmed",
    stationUnknown: "Station not confirmed",
    layoutUnknown: "Layout not confirmed",
    source: "Source",
    analyze: "Analyze"
  },
  compare: {
    title: "Compare Properties",
    subtitle: "Select two to five saved properties, apply your Buying Profile weights, and generate a ranked decision report.",
    weights: "Ranking weights",
    table: "Weighted score table",
    emptyTitle: "No comparison yet",
    emptyBody: "Choose saved properties and generate a comparison to see rankings, trade-offs, red flags, and the best fit for you."
  },
  buyingProfile: {
    title: "Buying Profile",
    subtitle: "Define what a good home means for you. The AI uses this profile for single-property analysis, comparison ranking, red flag detection, and future recommendations.",
    whyTitle: "How this affects AI results",
    whyBody: "Budget and loan assumptions shape affordability checks. Commute and lifestyle choices shape fit scoring. Risk tolerance and weights shape ranking and red flags.",
    budget: "Budget",
    commute: "Commute",
    lifestyle: "Lifestyle",
    riskTolerance: "Risk tolerance",
    rankingWeights: "Ranking weights",
    noProfileTitle: "No Buying Profile saved yet",
    noProfileBody: "Save your criteria once, then reuse them across analysis and comparisons.",
    lastUpdated: "Last updated"
  },
  reports: {
    title: "Reports",
    emptyTitle: "No reports yet",
    emptyBody: "Saved comparison reports and single-property analysis snapshots will appear here."
  },
  settings: {
    title: "Settings",
    subtitle: "Manage account basics, local AI runtime, public data keys, language readiness, and privacy controls.",
    ollama: "Ollama local AI",
    currentBaseUrl: "Current base URL",
    currentModel: "Current model",
    connectionStatus: "Connection status",
    modelStatus: "Model availability",
    missingModel: "Selected model is not installed locally.",
    offline: "Ollama is not running.",
    runCommand: "Start Ollama",
    pullCommand: "Pull selected model",
    language: "Language",
    languageHelp: "English is the only active MVP language. Japanese and Chinese dictionaries are reserved for a future release.",
    account: "Account",
    privacy: "Privacy and data deletion",
    mlit: "MLIT API key status"
  },
  ai: {
    analysis: "AI Analysis",
    verdict: "Verdict",
    strengths: "Strengths",
    weaknesses: "Weaknesses",
    risks: "Risks",
    cost: "Cost & Loan Pressure",
    commuteLifestyle: "Commute & Lifestyle",
    assetValue: "Asset Value",
    questions: "Questions to Ask Agent",
    confidence: "Confidence",
    missingData: "Missing Data",
    skeletonTitle: "Building structured analysis",
    skeletonBody: "Checking evidence, risk levels, affordability, and unanswered questions."
  },
  auth: {
    requiredTitle: "Sign in required",
    requiredBody: "Saved properties, AI analysis, comparisons, and reports are available after sign-in.",
    signIn: "Sign in"
  }
} as const;

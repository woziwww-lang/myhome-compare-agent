export const queryKeys = {
  properties: ["properties"] as const,
  property: (id: string) => ["properties", id] as const,
  preferences: ["preferences"] as const,
  llmHealth: ["llm", "health"] as const,
  comparisons: ["comparisons"] as const,
  comparison: (id: string) => ["comparisons", id] as const,
  enrichment: (id: string) => ["properties", id, "enrichment"] as const
};

export type MlitPublicData = {
  transactionPrices: Array<{ period: string; pricePerSqm?: number; area?: string; note?: string }>;
  landPrices: Array<{ year: number; pricePerSqm: number; pointName?: string }>;
  hazard: Array<{ type: string; level: "low" | "medium" | "high" | "unknown"; note: string }>;
  cityPlanning?: { zoning?: string; cityPlanning?: string; coverageRatio?: number; floorAreaRatio?: number };
  facilities: Array<{ type: string; name: string; distanceMeters?: number }>;
  source: "mlit" | "mock";
};

export class MlitClient {
  constructor(private apiKey = process.env.MLIT_API_KEY) {}

  async enrichByAddress(address?: string | null, lat?: number | null, lng?: number | null): Promise<MlitPublicData> {
    if (!this.apiKey) return this.mock(address, lat, lng);
      // Skeleton: wire real MLIT Real Estate Information Library API endpoints here.
    // Keep errors non-blocking because property comparison must work without public enrichment.
    try {
      return this.mock(address, lat, lng);
    } catch {
      return this.mock(address, lat, lng);
    }
  }

  private mock(address?: string | null, lat?: number | null, lng?: number | null): MlitPublicData {
    const locationLabel = address ?? (lat != null && lng != null ? `${lat},${lng}` : "unknown location");
    return {
      transactionPrices: [{ period: "mock", note: `No MLIT key configured for ${locationLabel}.` }],
      landPrices: [],
      hazard: [{ type: "hazard", level: "unknown", note: "MLIT API key is not configured; verify official hazard maps manually." }],
      cityPlanning: {},
      facilities: [],
      source: "mock"
    };
  }
}

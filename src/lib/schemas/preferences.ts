import { z } from "zod";
import { DEFAULT_WEIGHTS } from "@/lib/constants";

export const weightsSchema = z.object({
  priceFit: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.priceFit),
  monthlyPayment: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.monthlyPayment),
  commute: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.commute),
  lifestyle: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.lifestyle),
  assetValue: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.assetValue),
  disasterRisk: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.disasterRisk),
  neighborhood: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.neighborhood),
  maintenanceRisk: z.number().min(0).max(100).default(DEFAULT_WEIGHTS.maintenanceRisk)
});

export const lifestyleSchema = z.object({
  needParking: z.boolean().default(false),
  preferQuietArea: z.boolean().default(false),
  preferSupermarketNearby: z.boolean().default(false),
  preferParkNearby: z.boolean().default(false),
  preferHospitalNearby: z.boolean().default(false),
  preferSchoolNearby: z.boolean().default(false)
});

export const toleranceSchema = z.object({
  disasterRiskTolerance: z.enum(["low", "medium", "high"]).default("medium"),
  oldBuildingTolerance: z.enum(["low", "medium", "high"]).default("medium"),
  repairCostTolerance: z.enum(["low", "medium", "high"]).default("medium"),
  resaleRiskTolerance: z.enum(["low", "medium", "high"]).default("medium")
});

export const userPreferenceSchema = z.object({
  budgetMax: z.coerce.number().int().positive().optional().nullable(),
  downPayment: z.coerce.number().int().nonnegative().optional().nullable(),
  loanYears: z.coerce.number().int().min(1).max(50).default(35),
  interestRate: z.coerce.number().min(0).max(20).default(0.7),
  monthlyPaymentMax: z.coerce.number().int().positive().optional().nullable(),
  workLocation: z.string().max(200).optional().nullable(),
  nearestPreferredStation: z.string().max(200).optional().nullable(),
  maxCommuteMinutes: z.coerce.number().int().positive().optional().nullable(),
  maxTransfers: z.coerce.number().int().min(0).max(5).optional().nullable(),
  familySize: z.coerce.number().int().min(1).max(10).optional().nullable(),
  lifestyleJson: lifestyleSchema.optional(),
  toleranceJson: toleranceSchema.optional(),
  importanceWeightsJson: weightsSchema.optional(),
  riskTolerance: z.enum(["low", "medium", "high"]).default("medium")
});

export type BuyingProfileInput = z.infer<typeof userPreferenceSchema>;

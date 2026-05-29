import { z } from "zod";

const optionalMoney = z.coerce.number().int().nonnegative().optional().nullable();
const optionalFloat = z.coerce.number().nonnegative().optional().nullable();
const optionalInt = z.coerce.number().int().optional().nullable();
const optionalText = z.string().trim().max(500).optional().nullable();

export const propertySourceSchema = z.enum(["suumo", "athome", "lifull", "generic", "manual"]);

export const propertyExtractedSchema = z.object({
  title: z.string().trim().min(1).max(300),
  sourceName: propertySourceSchema.default("generic"),
  sourceUrl: z.string().url(),
  price: optionalMoney,
  address: optionalText,
  nearestStation: optionalText,
  walkMinutes: optionalInt,
  layout: optionalText,
  propertyType: optionalText,
  buildingAge: optionalInt,
  landArea: optionalFloat,
  buildingArea: optionalFloat,
  exclusiveArea: optionalFloat,
  floor: optionalInt,
  totalFloors: optionalInt,
  structure: optionalText,
  managementFee: optionalMoney,
  repairReserveFee: optionalMoney,
  parking: optionalText,
  rights: optionalText,
  cityPlanning: optionalText,
  zoning: optionalText,
  buildingCoverageRatio: optionalFloat,
  floorAreaRatio: optionalFloat,
  handoverDate: optionalText,
  transactionType: optionalText,
  agencyName: optionalText,
  images: z.array(z.string().url()).max(8).default([]),
  rawExtractedText: z.string().max(16000).optional(),
  extractionConfidence: z.number().min(0).max(1).default(0.4),
  missingFields: z.array(z.string()).default([])
});

export const propertyCreateSchema = propertyExtractedSchema.omit({
  rawExtractedText: true
}).extend({
  rawText: z.string().max(16000).optional()
});

export const ingestUrlSchema = z.object({
  url: z.string().url()
});

export const extractFromTextSchema = z.object({
  sourceUrl: z.string().url().optional(),
  sourceName: propertySourceSchema.default("manual"),
  text: z.string().min(20).max(16000)
});

export type PropertyExtracted = z.infer<typeof propertyExtractedSchema>;

import { propertySourceSchema } from "@/lib/schemas/property";

export type PropertySource = typeof propertySourceSchema._type;

export function detectSource(url: string): PropertySource {
  const host = new URL(url).hostname.toLowerCase();
  if (host.includes("suumo.jp")) return "suumo";
  if (host.includes("athome.co.jp")) return "athome";
  if (host.includes("homes.co.jp")) return "lifull";
  return "generic";
}

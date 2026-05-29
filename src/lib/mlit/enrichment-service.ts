import { prisma } from "@/lib/db/prisma";
import { MlitClient } from "./client";

export async function enrichPropertyPublicData(propertyId: string, userId: string) {
  const property = await prisma.property.findFirst({ where: { id: propertyId, userId } });
  if (!property) throw new Error("Property not found.");
  const client = new MlitClient();
  const data = await client.enrichByAddress(property.address, property.latitude, property.longitude);
  return prisma.propertyPublicData.create({
    data: {
      propertyId,
      provider: "mlit",
      status: data.source === "mock" ? "mock" : "success",
      dataJson: JSON.stringify(data)
    }
  });
}

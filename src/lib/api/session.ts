import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function requireUserId() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.email
    ? (await import("@/lib/db/prisma")).prisma.user.findUnique({ where: { email: session.user.email } })
    : null;
  const user = userId ? await userId : null;
  if (!user?.id) {
    return null;
  }
  return user.id;
}

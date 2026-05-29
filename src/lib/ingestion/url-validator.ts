import dns from "node:dns/promises";
import net from "node:net";

const PRIVATE_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);

function isPrivateIp(ip: string) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a === 169;
  }
  return ip === "::1" || ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80");
}

export async function validatePublicHttpUrl(input: string) {
  const url = new URL(input);
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Only http/https URLs are allowed.");
  }
  if (url.username || url.password) {
    throw new Error("Credentials in URLs are not allowed.");
  }
  if (PRIVATE_HOSTS.has(url.hostname.toLowerCase()) || isPrivateIp(url.hostname)) {
    throw new Error("Private or local network URLs are not allowed.");
  }
  try {
    const records = await dns.lookup(url.hostname, { all: true });
    if (records.some((record) => isPrivateIp(record.address))) {
      throw new Error("URL resolves to a private network address.");
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes("private")) throw error;
  }
  return url;
}

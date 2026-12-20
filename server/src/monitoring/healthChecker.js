import axios from "axios";
import dns from "dns/promises";
import net from "net";

const isPrivateIp = (ip) => {
  if (net.isIPv6(ip)) {
    return ip === "::1" || ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80");
  }
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 || a === 10 || a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254)
  );
};

export const validateUrl = async (url) => {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("Invalid URL");
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only http and https URLs are allowed");
  }
  const { address } = await dns.lookup(parsed.hostname);
  if (isPrivateIp(address)) {
    throw new Error("Private or local addresses are blocked");
  }
};

export const checkService = async (service) => {
  const start = Date.now();
  try {
    await validateUrl(service.url);
    const response = await axios.get(service.url, {
      timeout: service.timeout,
      validateStatus: () => true,
      maxRedirects: 0,
    });
    const healthy = response.status >= 200 && response.status < 400;
    return {
      status: healthy ? "success" : "failure",
      statusCode: response.status,
      responseTime: Date.now() - start,
      error: healthy ? null : `HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      status: error.code === "ECONNABORTED" ? "timeout" : "failure",
      statusCode: null,
      responseTime: Date.now() - start,
      error: error.message,
    };
  }
};
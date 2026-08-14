export function trackingUrl(code: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/c/${code}`;
}
export function appendUtm(link: {
  destinationUrl: string;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
}) {
  const url = new URL(link.destinationUrl);
  const utms = {
    utm_source: link.utmSource,
    utm_medium: link.utmMedium,
    utm_campaign: link.utmCampaign,
    utm_content: link.utmContent,
    utm_term: link.utmTerm,
  };
  Object.entries(utms).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });
  return url.toString();
}
export function shortCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}
export function isValidDestination(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

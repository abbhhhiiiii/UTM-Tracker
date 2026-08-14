import { NextResponse } from "next/server";
export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw Error();
    const parameters = Object.fromEntries(parsed.searchParams.entries());
    const utm = Object.fromEntries(
      [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content",
        "utm_term",
      ].map((k) => [k, parsed.searchParams.get(k) || null]),
    );
    return NextResponse.json({
      baseUrl: `${parsed.origin}${parsed.pathname}`,
      hostname: parsed.hostname,
      protocol: parsed.protocol,
      pathname: parsed.pathname,
      parameters,
      utm,
    });
  } catch {
    return NextResponse.json(
      { error: "Enter a valid HTTP or HTTPS URL." },
      { status: 400 },
    );
  }
}

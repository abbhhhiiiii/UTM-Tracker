import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { appendUtm } from "@/lib/utils";
function clientInfo(agent: string) {
  const lower = agent.toLowerCase();
  return {
    isBot: /bot|crawler|spider|preview/.test(lower),
    deviceType: /mobile|android|iphone/.test(lower)
      ? "Mobile"
      : /ipad|tablet/.test(lower)
        ? "Tablet"
        : "Desktop",
    browser: lower.includes("edg")
      ? "Edge"
      : lower.includes("firefox")
        ? "Firefox"
        : lower.includes("safari") && !lower.includes("chrome")
          ? "Safari"
          : lower.includes("chrome")
            ? "Chrome"
            : "Other",
    operatingSystem: lower.includes("android")
      ? "Android"
      : lower.includes("iphone") || lower.includes("ipad")
        ? "iOS"
        : lower.includes("windows")
          ? "Windows"
          : lower.includes("mac")
            ? "macOS"
            : "Other",
  };
}
export async function GET(
  request: NextRequest,
  { params }: { params: { shortCode: string } },
) {
  const link = await prisma.trackingLink.findUnique({
    where: { shortCode: params.shortCode },
  });
  if (!link || link.status !== "ACTIVE")
    return new NextResponse(
      "<h1>Link unavailable</h1><p>This campaign link is paused or has expired.</p>",
      { status: 404, headers: { "content-type": "text/html" } },
    );
  const anonymous = request.cookies.get("st_vid")?.value || crypto.randomUUID();
  const agent = request.headers.get("user-agent") || "";
  const info = clientInfo(agent);
  if (!info.isBot)
    await prisma.click.create({
      data: {
        trackingLinkId: link.id,
        anonymousVisitorId: anonymous,
        userAgent: agent,
        referer: request.headers.get("referer"),
        ipAddress: request.headers
          .get("x-forwarded-for")
          ?.split(",")[0]
          ?.trim(),
        ...info,
      },
    });
  const response = NextResponse.redirect(appendUtm(link), 302);
  if (!request.cookies.get("st_vid"))
    response.cookies.set("st_vid", anonymous, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 365,
    });
  return response;
}

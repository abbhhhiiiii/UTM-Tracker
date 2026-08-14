import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export async function GET() {
  const [clicks, links, campaigns, unique] = await Promise.all([
    prisma.click.count(),
    prisma.trackingLink.count(),
    prisma.campaign.count(),
    prisma.click.groupBy({ by: ["anonymousVisitorId"] }),
  ]);
  return NextResponse.json({
    totalClicks: clicks,
    totalLinks: links,
    totalCampaigns: campaigns,
    uniqueVisitors: unique.length,
  });
}

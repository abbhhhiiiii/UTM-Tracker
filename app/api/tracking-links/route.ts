import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isValidDestination, shortCode } from "@/lib/utils";
export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json(
    await prisma.trackingLink.findMany({
      include: { campaign: true, _count: { select: { clicks: true } } },
      orderBy: { createdAt: "desc" },
    }),
  );
}
export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!isValidDestination(body.destinationUrl))
      return NextResponse.json(
        { error: "Destination must be a valid HTTP/HTTPS URL." },
        { status: 400 },
      );
    let code = shortCode();
    while (await prisma.trackingLink.findUnique({ where: { shortCode: code } }))
      code = shortCode();
    const link = await prisma.trackingLink.create({
      data: { ...body, shortCode: code },
    });
    return NextResponse.json(link, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create tracking link." },
      { status: 400 },
    );
  }
}

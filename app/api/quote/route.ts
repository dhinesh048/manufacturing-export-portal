import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const quote = await prisma.quote.create({
      data: {
        name: body.name,
        email: body.email,
        origin: body.origin,
        destination: body.destination,
        weight: body.weight ? parseFloat(body.weight) : null,
        serviceType: body.serviceType,
        estimatedPrice: body.estimatedPrice ? parseFloat(body.estimatedPrice) : null,
      },
    });
    return NextResponse.json({ success: true, quote });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to save quote." }, { status: 500 });
  }
}

export async function GET() {
  try {
    const quotes = await prisma.quote.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ success: true, quotes });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to fetch quotes." }, { status: 500 });
  }
}

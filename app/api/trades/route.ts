import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "tradeglobal_secret";

function getUserId(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return decoded.userId;
  } catch { return null; }
}

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const trades = await prisma.trade.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ trades });
}

export async function POST(req: NextRequest) {
  const userId = getUserId(req);
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const trade = await prisma.trade.create({
    data: {
      userId,
      productName: body.productName,
      tradeType: body.tradeType,
      quantity: body.quantity ? parseFloat(body.quantity) : null,
      unit: body.unit,
      pricePerUnit: body.pricePerUnit ? parseFloat(body.pricePerUnit) : null,
      totalValue: body.totalValue ? parseFloat(body.totalValue) : null,
      currency: body.currency || "USD",
      originCountry: body.originCountry,
      destinationCountry: body.destinationCountry,
      carrier: body.carrier,
      trackingId: body.trackingId,
      status: body.status || "pending",
      shipmentDate: body.shipmentDate ? new Date(body.shipmentDate) : null,
    },
  });
  return NextResponse.json({ trade });
}

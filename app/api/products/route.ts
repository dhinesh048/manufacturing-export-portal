import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "tradeglobal_secret";

function getUser(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
  } catch { return null; }
}

export async function GET(req: NextRequest) {
  const user = getUser(req);
  if (!user || user.role !== "seller") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await prisma.product.findMany({ where: { userId: user.userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const user = getUser(req);
  if (!user || user.role !== "seller") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const product = await prisma.product.create({
    data: {
      userId: user.userId,
      name: body.name,
      category: body.category,
      hsCode: body.hsCode,
      description: body.description,
      quantity: body.quantity ? parseFloat(body.quantity) : null,
      unit: body.unit,
      pricePerUnit: body.pricePerUnit ? parseFloat(body.pricePerUnit) : null,
      currency: body.currency || "USD",
      originCountry: body.originCountry,
      status: "pending",
    },
  });
  return NextResponse.json({ product });
}

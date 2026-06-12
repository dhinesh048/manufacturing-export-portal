import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "tradeglobal_secret";

function getUser(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; role: string; email: string };
  } catch { return null; }
}

export async function GET(req: NextRequest) {
  const user = getUser(req);
  const adminEmail = "dhinesh@gmail.com";
  if (!user || user.role !== "admin" || user.email !== adminEmail) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [pendingProducts, approvedProducts, trades, sellerCount] = await Promise.all([
    prisma.product.findMany({ where: { status: "pending" }, include: { user: { select: { name: true, email: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.product.findMany({ where: { status: "approved" }, include: { user: { select: { name: true, email: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.trade.findMany({ include: { user: true, product: true }, orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.user.count({ where: { role: "seller" } }),
  ]);

  return NextResponse.json({ pendingProducts, approvedProducts, trades, sellerCount });
}

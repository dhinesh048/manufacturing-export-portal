import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "tradeglobal_secret";

function getRole(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { role: string };
    return decoded.role;
  } catch { return null; }
}

export async function GET(req: NextRequest) {
  const role = getRole(req);
  if (role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const users = await prisma.user.findMany({
    where: { role: "user" },
    orderBy: { createdAt: "desc" },
    select: {
      id: true, name: true, email: true, role: true, createdAt: true,
      _count: { select: { products: true, trades: true } },
      trades: { orderBy: { createdAt: "desc" }, take: 1, select: { createdAt: true } },
    },
  });

  const result = users.map((u: typeof users[number]) => ({
    _id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt,
    productCount: u._count.products,
    tradeCount: u._count.trades,
    lastActivity: u.trades[0]?.createdAt || u.createdAt,
  }));

  return NextResponse.json({ users: result });
}

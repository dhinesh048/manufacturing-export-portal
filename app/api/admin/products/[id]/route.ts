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

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const user = getUser(req);
  const adminEmail = "dhinesh@gmail.com";
  if (!user || user.role !== "admin" || user.email !== adminEmail) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const action = body.action;
  if (action !== "approve" && action !== "decline") {
    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  }

  const newStatus = action === "approve" ? "approved" : "declined";

  const dataUpdate: any = { status: newStatus };
  if (action === "decline") {
    dataUpdate.declineReason = body.reason || null;
  } else {
    dataUpdate.declineReason = null;
  }

  const product = await prisma.product.update({
    where: { id },
    data: dataUpdate,
  });

  return NextResponse.json({ product });
}

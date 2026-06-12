import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import Product from '@/model/product';

function getToken(req: NextRequest) {
  const token = req.cookies.get('mp_token')?.value;
  if (!token) return null;
  try { return jwt.verify(token, process.env.JWT_SECRET!) as { id: string; name: string; email: string; role: string }; }
  catch { return null; }
}

// PATCH: admin approves or rejects a product
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = getToken(req);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  await connectDB();
  const { id } = await params;
  const { status } = await req.json();
  if (!['approved', 'rejected'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }
  const product = await Product.findByIdAndUpdate(id, { status }, { new: true });
  return NextResponse.json(product);
}

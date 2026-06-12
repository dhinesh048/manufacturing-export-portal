import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import Product from '@/model/product';
import Order from '@/model/order';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('mp_token')?.value;
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET!) as { role: string };
    if (user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  await connectDB();
  const [products, orders] = await Promise.all([
    Product.find({}).sort({ createdAt: -1 }),
    Order.find({}).sort({ createdAt: -1 }),
  ]);
  return NextResponse.json({ products, orders });
}

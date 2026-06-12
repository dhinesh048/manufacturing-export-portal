import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import Order from '@/model/order';
import Product from '@/model/product';

function getToken(req: NextRequest) {
  const token = req.cookies.get('mp_token')?.value;
  if (!token) return null;
  try { return jwt.verify(token, process.env.JWT_SECRET!) as { id: string; name: string; email: string; role: string }; }
  catch { return null; }
}

export async function GET(req: NextRequest) {
  const user = getToken(req);
  if (!user || user.role === 'buyer') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const orders = await Order.find({}).sort({ createdAt: -1 });
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  const user = getToken(req);
  if (!user || user.role !== 'buyer') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const { productId } = await req.json();
  const product = await Product.findById(productId);
  if (!product || product.status !== 'approved') {
    return NextResponse.json({ error: 'Product not available' }, { status: 404 });
  }
  const order = await Order.create({
    productId: product._id,
    productName: product.name,
    price: product.price,
    buyerId: user.id,
    buyerName: user.name,
    buyerEmail: user.email,
    sellerId: product.sellerId,
    sellerName: product.sellerName,
    sellerEmail: product.sellerEmail,
  });
  return NextResponse.json(order, { status: 201 });
}

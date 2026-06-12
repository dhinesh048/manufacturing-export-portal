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

// GET: buyers see approved products, sellers see their own products, admin sees all
export async function GET(req: NextRequest) {
  await connectDB();
  const user = getToken(req);
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';

  const query: Record<string, unknown> = {};

  if (!user || user.role === 'buyer') {
    query.status = 'approved';
  } else if (user.role === 'seller') {
    query.sellerId = user.id;
  }
  // admin: no filter

  if (search) query.name = { $regex: search, $options: 'i' };

  let products = await Product.find(query).sort({ createdAt: -1 });

  if (sort === 'price_asc') products = products.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') products = products.sort((a, b) => b.price - a.price);

  return NextResponse.json(products);
}

// POST: seller submits a new product (status=pending)
export async function POST(req: NextRequest) {
  const user = getToken(req);
  if (!user || user.role !== 'seller') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  await connectDB();
  const body = await req.json();
  const { name, description, price, category, quantity, imageUrl } = body;
  if (!name || !description || !price || !category || !quantity) {
    return NextResponse.json({ error: 'All fields required' }, { status: 400 });
  }
  const product = await Product.create({
    name, description, price, category, quantity,
    imageUrl: imageUrl || '',
    sellerId: user.id,
    sellerName: user.name,
    sellerEmail: user.email,
    status: 'pending',
  });
  return NextResponse.json(product, { status: 201 });
}

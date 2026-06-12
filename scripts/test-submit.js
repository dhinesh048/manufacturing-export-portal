const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'tradeglobal_secret';

async function main() {
  // ensure seller user exists
  const email = 'test-seller@example.com';
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const passwordHash = await bcrypt.hash('password', 10);
    user = await prisma.user.create({ data: { name: 'Test Seller', email, passwordHash, role: 'seller' } });
    console.log('Created test seller', user.id);
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  console.log('Using token:', token);

  // submit product (dev server runs on 3002)
  const res = await fetch('http://localhost:3002/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name: 'Test Product', category: 'Electronics', hsCode: '1234', originCountry: 'USA', pricePerUnit: 10, quantity: 5, currency: 'USD', unit: 'pcs', description: 'Test' }),
  });

  console.log('Response status', res.status);
  try {
    const body = await res.json();
    console.log('Response body', body);
  } catch (err) {
    const text = await res.text();
    console.error('Non-JSON response:', text);
  }

  await prisma.$disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });

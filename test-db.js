const { PrismaClient } = require('@prisma/client');

(async () => {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('Prisma connected successfully');
    const result = await prisma.$queryRaw`SELECT 1 as ok`;
    console.log('Query result:', result);
  } catch (err) {
    console.error('Prisma connection error:');
    console.error(err);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
})();

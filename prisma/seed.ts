import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/auth/password';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminEmail = 'rishabh@pos.local';
  const adminPassword = 'Rishabh@123';
  const adminHash = await hashPassword(adminPassword);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash: adminHash,
      role: 'MANAGER',
      isActive: true,
    },
  });

  // Create customer
  await prisma.customer.upsert({
    where: { email: 'shrivastavrishabh003@gmail.com' },
    update: {},
    create: {
      name: 'Rishabh Shrivastav',
      phone: '9682852240',
      email: 'shrivastavrishabh003@gmail.com',
      loyaltyPoints: 150,
    },
  });

  console.log('Seeded admin user:', adminEmail, 'password:', adminPassword);
  console.log('Seeded customer: Rishabh Shrivastav');
}

main().finally(async () => {
  await prisma.$disconnect();
});
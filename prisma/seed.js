import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  const user = await prisma.user.create({
    data: {
      email: 'seeduser@sereni.com',
      name: 'Seed User',
      password: hashedPassword,
    },
  });

  await prisma.mood.createMany({
    data: [
      { mood: 'happy', note: 'Had a great coffee!', userId: user.id },
      { mood: 'calm', note: 'Did some meditation.', userId: user.id },
      { mood: 'anxious', note: 'Too much work today.', userId: user.id },
    ],
  });

  await prisma.journal.createMany({
    data: [
      { title: 'Day 1', content: 'Started my backend journey.', userId: user.id },
      { title: 'Day 2', content: 'Learned about JWT and middleware.', userId: user.id },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
try {
  const matches = await db.match.findMany({ take: 3 });
  console.log('✅ Prisma connected! Matches found:', matches.length);
  matches.forEach(m => console.log(' -', m.teams, '@', m.venue));
} catch(e) {
  console.error('❌ Prisma error:', e.message);
  console.error('   DATABASE_URL being used:', process.env.DATABASE_URL?.replace(/:([^:@]+)@/, ':****@'));
} finally {
  await db.$disconnect();
}

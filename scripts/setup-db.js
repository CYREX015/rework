/**
 * Direct DB setup script using raw pg driver.
 * Run: node scripts/setup-db.js
 * This bypasses Prisma's schema engine which can't connect through some firewalls.
 */
const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('❌ DATABASE_URL not found in env files');
  process.exit(1);
}

const client = new Client({ connectionString: DATABASE_URL });

const CREATE_TABLES = `
  CREATE TABLE IF NOT EXISTS "User" (
    "id"        TEXT PRIMARY KEY,
    "email"     TEXT NOT NULL UNIQUE,
    "name"      TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS "Match" (
    "id"               TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "teams"            TEXT NOT NULL,
    "date"             TIMESTAMP NOT NULL,
    "venue"            TEXT NOT NULL,
    "price"            DOUBLE PRECISION NOT NULL,
    "availableTickets" INTEGER NOT NULL,
    "totalTickets"     INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "Order" (
    "id"         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "userId"     TEXT NOT NULL,
    "matchId"    TEXT NOT NULL,
    "quantity"   INTEGER NOT NULL,
    "totalPrice" DOUBLE PRECISION NOT NULL,
    "status"     TEXT NOT NULL,
    "createdAt"  TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_user  FOREIGN KEY ("userId")  REFERENCES "User"("id"),
    CONSTRAINT fk_match FOREIGN KEY ("matchId") REFERENCES "Match"("id")
  );
`;

const MATCHES = [
  { teams: "Mexico vs South Africa",    date: "2026-06-11T12:00:00Z", venue: "Estadio Azteca, Mexico City",        price: 900,  total: 12 },
  { teams: "South Korea vs UEFA",       date: "2026-06-11T12:00:00Z", venue: "Estadio Akron, Guadalajara",         price: 700,  total: 12 },
  { teams: "Canada vs UEFA Playoff A",  date: "2026-06-12T12:00:00Z", venue: "BMO Field, Toronto",                 price: 1000, total: 12 },
  { teams: "USA vs Paraguay",           date: "2026-06-12T12:00:00Z", venue: "SoFi Stadium, Los Angeles",          price: 1200, total: 12 },
  { teams: "Qatar vs Switzerland",      date: "2026-06-13T12:00:00Z", venue: "Levis Stadium, San Francisco",       price: 1500, total: 12 },
  { teams: "Brazil vs Morocco",         date: "2026-06-13T12:00:00Z", venue: "MetLife Stadium, New York",          price: 1200, total: 15 },
  { teams: "Haiti vs Scotland",         date: "2026-06-14T12:00:00Z", venue: "Gillette Stadium, Boston",           price: 900,  total: 15 },
  { teams: "Netherlands vs Japan",      date: "2026-06-14T12:00:00Z", venue: "AT&T Stadium, Dallas",               price: 1200, total: 15 },
  { teams: "Germany vs Curacao",        date: "2026-06-14T12:00:00Z", venue: "NRG Stadium, Houston",               price: 1200, total: 15 },
  { teams: "Ivory Coast vs Ecuador",    date: "2026-06-15T12:00:00Z", venue: "Lincoln Financial Field, Philadelphia", price: 950, total: 8 },
  { teams: "Spain vs Cape Verde",       date: "2026-06-15T12:00:00Z", venue: "Mercedes-Benz Stadium, Atlanta",     price: 1200, total: 8 },
  { teams: "Belgium vs Egypt",          date: "2026-06-15T12:00:00Z", venue: "Lumen Field, Seattle",               price: 800,  total: 8 },
  { teams: "France vs Senegal",         date: "2026-06-16T12:00:00Z", venue: "MetLife Stadium, New York",          price: 1200, total: 8 },
];

async function main() {
  console.log('🔌 Connecting to database...');
  await client.connect();
  console.log('✅ Connected!');

  console.log('🏗️  Creating tables...');
  await client.query(CREATE_TABLES);
  console.log('✅ Tables created (or already exist)');

  console.log('🌱 Checking existing matches...');
  const { rows: existing } = await client.query('SELECT id FROM "Match" LIMIT 1');
  
  if (existing.length > 0) {
    console.log('⚠️  Matches already exist, skipping seed. Delete them in Supabase if you want to re-seed.');
  } else {
    console.log('🌱 Seeding matches...');
    for (const m of MATCHES) {
      const { rows } = await client.query(
        `INSERT INTO "Match" ("teams", "date", "venue", "price", "availableTickets", "totalTickets")
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
        [m.teams, m.date, m.venue, m.price, m.total, m.total]
      );
      console.log(`  ✓ Created: ${m.teams} (${rows[0].id})`);
    }
    console.log(`✅ Seeded ${MATCHES.length} matches!`);
  }

  await client.end();
  console.log('\n🎉 Database setup complete! Restart the dev server and visit http://localhost:3000');
}

main().catch(e => {
  console.error('❌ Error:', e.message);
  client.end();
  process.exit(1);
});

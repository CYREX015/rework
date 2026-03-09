import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const matches = [
    {
      teams: "Mexico vs South Africa",
      date: new Date("2026-06-11T12:00:00Z"),
      venue: "Estadio Azteca, Mexico City",
      price: 900,
      totalTickets: 12,
      availableTickets: 12,
    },
    {
      teams: "South Korea vs UEFA Playoff",
      date: new Date("2026-06-11T12:00:00Z"),
      venue: "Estadio Akron, Guadalajara",
      price: 700,
      totalTickets: 12,
      availableTickets: 12,
    },
    {
      teams: "Canada vs UEFA Playoff A",
      date: new Date("2026-06-12T12:00:00Z"),
      venue: "BMO Field, Toronto",
      price: 1000,
      totalTickets: 12,
      availableTickets: 12,
    },
    {
      teams: "USA vs Paraguay",
      date: new Date("2026-06-12T12:00:00Z"),
      venue: "SoFi Stadium, Los Angeles",
      price: 1200,
      totalTickets: 12,
      availableTickets: 12,
    },
    {
      teams: "Qatar vs Switzerland",
      date: new Date("2026-06-13T12:00:00Z"),
      venue: "Levi's Stadium, San Francisco",
      price: 1500,
      totalTickets: 12,
      availableTickets: 12,
    },
    {
      teams: "Brazil vs Morocco",
      date: new Date("2026-06-13T12:00:00Z"),
      venue: "MetLife Stadium, New York/New Jersey",
      price: 1200,
      totalTickets: 15,
      availableTickets: 15,
    },
    {
      teams: "Haiti vs Scotland",
      date: new Date("2026-06-14T12:00:00Z"),
      venue: "Boston Stadium, Boston",
      price: 900,
      totalTickets: 15,
      availableTickets: 15,
    },
    {
      teams: "Netherlands vs Japan",
      date: new Date("2026-06-14T12:00:00Z"),
      venue: "Dallas Stadium, Dallas",
      price: 1200,
      totalTickets: 15,
      availableTickets: 15,
    },
    {
      teams: "Germany vs Curacao",
      date: new Date("2026-06-14T12:00:00Z"),
      venue: "Houston Stadium, Houston",
      price: 1200,
      totalTickets: 15,
      availableTickets: 15,
    },
    {
      teams: "Ivory Coast vs Ecuador",
      date: new Date("2026-06-15T12:00:00Z"),
      venue: "Philadelphia Stadium",
      price: 950,
      totalTickets: 8,
      availableTickets: 8,
    },
    {
      teams: "Spain vs Cape Verde",
      date: new Date("2026-06-15T12:00:00Z"),
      venue: "Atlanta Stadium",
      price: 1200,
      totalTickets: 8,
      availableTickets: 8,
    },
    {
      teams: "Belgium vs Egypt",
      date: new Date("2026-06-15T12:00:00Z"),
      venue: "Seattle Stadium, Seattle",
      price: 800,
      totalTickets: 8,
      availableTickets: 8,
    },
    {
      teams: "France vs Senegal",
      date: new Date("2026-06-16T12:00:00Z"),
      venue: "New York/New Jersey Stadium",
      price: 1200,
      totalTickets: 8,
      availableTickets: 8,
    }
  ];

  console.log(`Start seeding ...`)
  for (const m of matches) {
    const match = await prisma.match.create({
      data: m,
    })
    console.log(`Created match with id: ${match.id}`)
  }
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

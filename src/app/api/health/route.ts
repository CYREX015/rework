import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const status = {
    timestamp: new Date().toISOString(),
    services: {
      database: { status: "unknown", message: "", tables: {} as Record<string, number> },
      clerk: { status: "unknown", message: "" },
      environment: { status: "unknown", vars: {} as Record<string, boolean> },
    },
  };

  // ---- 1. Check Environment Variables ----
  const requiredVars = [
    "DATABASE_URL",
    "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY",
    "CLERK_SECRET_KEY",
  ];
  const envCheck: Record<string, boolean> = {};
  for (const v of requiredVars) {
    envCheck[v] = !!process.env[v];
  }
  status.services.environment = {
    status: Object.values(envCheck).every(Boolean) ? "ok" : "missing_vars",
    vars: envCheck,
  };

  // ---- 2. Check Database Connection via Prisma ----
  try {
    await prisma.$connect();
    const matchCount = await prisma.match.count();
    const orderCount = await prisma.order.count();
    const userCount = await prisma.user.count();
    status.services.database = {
      status: "ok",
      message: "Connected to PostgreSQL via Supabase",
      tables: { matches: matchCount, orders: orderCount, users: userCount },
    };
    await prisma.$disconnect();
  } catch (err: any) {
    status.services.database = {
      status: "error",
      message: err?.message ?? "Unknown database error",
      tables: {},
    };
  }

  // ---- 3. Check Clerk ----
  const clerkPublishable = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";
  if (clerkPublishable.startsWith("pk_")) {
    status.services.clerk = { status: "ok", message: "Clerk keys detected" };
  } else {
    status.services.clerk = {
      status: "error",
      message: "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is missing or invalid",
    };
  }

  const httpStatus =
    status.services.database.status === "ok" &&
    status.services.clerk.status === "ok"
      ? 200
      : 207;

  return NextResponse.json(status, { status: httpStatus });
}

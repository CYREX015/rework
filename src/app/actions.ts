"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function getMatches() {
  try {
    const matches = await prisma.match.findMany({
      orderBy: {
        date: "asc",
      },
    });
    return { success: true, data: matches };
  } catch (error) {
    console.error("Failed to fetch matches:", error);
    return { success: false, error: "Failed to fetch matches" };
  }
}

export async function getMatchById(id: string) {
  try {
    const match = await prisma.match.findUnique({
      where: { id },
    });
    
    if (!match) return { success: false, error: "Match not found" };
    
    return { success: true, data: match };
  } catch (error) {
    console.error(`Failed to fetch match ${id}:`, error);
    return { success: false, error: "Failed to fetch match details" };
  }
}

export async function createMockOrder(matchId: string, quantity: number, totalPrice: number) {
  // This is a temporary action before we implement real Stripe payments
  try {
    const user = await currentUser();
    
    if (!user) {
      return { success: false, error: "You must be logged in to purchase tickets." };
    }

    // 1. Check if enough tickets are available
    const match = await prisma.match.findUnique({
      where: { id: matchId }
    });

    if (!match) return { success: false, error: "Match not found" };
    if (match.availableTickets < quantity) return { success: false, error: "Not enough tickets available" };

    // 2. Upsert the user (Clerk manages auth externally, so we sync to our DB)
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: {
        id: user.id,
        email: user.primaryEmailAddress?.emailAddress || "unknown@email.com",
        name: user.fullName || "Unknown User",
      },
    });

    // 3. Wrap order creation + ticket decrement in a transaction
    const [order] = await prisma.$transaction([
      prisma.order.create({
        data: {
          userId: user.id,
          matchId: match.id,
          quantity,
          totalPrice,
          status: "COMPLETED",
        },
      }),
      prisma.match.update({
        where: { id: match.id },
        data: {
          availableTickets: {
            decrement: quantity,
          },
        },
      }),
    ]);

    revalidatePath("/");
    
    return { success: true, data: order };
  } catch (error) {
    console.error("Failed to create mock order:", error);
    return { success: false, error: "Failed to process order" };
  }
}

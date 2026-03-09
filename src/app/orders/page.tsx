import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import { Ticket, CalendarDays, MapPin } from "lucide-react";

export default async function OrdersPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: user.id
    },
    include: {
      match: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <Ticket className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-sans">My Tickets</h1>
        </div>

        {orders.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800">
            <Ticket className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No tickets yet</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              You haven't purchased any tickets for the FIFA World Cup 2026.
            </p>
            <a 
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-lg text-white bg-primary hover:bg-blue-700 transition-colors shadow-sm"
            >
              Browse Matches
            </a>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order: any) => (
              <div 
                key={order.id} 
                className="glass rounded-xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-6 items-center shadow-lg relative overflow-hidden group hover:border-primary/50 transition-colors"
              >
                {/* Decorative side ticket stub effect */}
                <div className="hidden md:block absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-primary to-blue-600"></div>
                
                <div className="flex-1 w-full relative z-10 pl-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {order.match.teams}
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400 border border-green-200 dark:border-green-800">
                      CONFIRMED
                    </span>
                  </div>
                  
                  <div className="space-y-2 mt-4 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center">
                      <CalendarDays className="w-4 h-4 mr-2 text-primary/70" />
                      {new Date(order.match.date).toLocaleDateString('en-US', {
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary/70" />
                      {order.match.venue}
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-auto md:border-l border-slate-200 dark:border-slate-800 md:pl-6 flex flex-col items-center md:items-end z-10 text-center md:text-right">
                  <p className="text-slate-500 tracking-wide text-xs uppercase font-semibold mb-1">
                    Order Total
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    ${order.totalPrice.toLocaleString()}
                  </p>
                  <p className="text-sm font-medium text-primary mt-1">
                    {order.quantity} Ticket{order.quantity > 1 ? 's' : ''}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 w-full text-center">
                    <span className="text-[10px] text-slate-400 font-mono tracking-widest break-all">
                      ID: {order.id.split('-')[0].toUpperCase()}
                    </span>
                  </div>
                </div>
                
                {/* Background watermarks */}
                <Trophy className="absolute -right-8 -bottom-8 w-40 h-40 text-slate-100 dark:text-slate-800/20 opacity-50 z-0 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

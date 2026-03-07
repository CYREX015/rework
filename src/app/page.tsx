import MatchCard from "@/components/MatchCard";
import Navbar from "@/components/Navbar";
import { getMatches } from "./actions";
import { Trophy } from "lucide-react";
import Image from "next/image";

export default async function Home() {
  const result = await getMatches();
  const matches = result.success ? result.data : [];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main>
        {/* Premium Hero Section */}
        <section className="relative overflow-hidden bg-slate-900 border-b border-white/10">
          <div className="absolute inset-0 w-full h-full opacity-30 select-none pointer-events-none">
            {/* Soft gradient orb in background */}
            <div className="absolute -top-[40%] text-center left-1/2 -translate-x-1/2 w-[80%] h-[80%] rounded-full bg-primary/40 blur-[120px]"></div>
          </div>
          
          <div className="container mx-auto px-4 py-24 relative z-10 flex flex-col items-center justify-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8">
               <Trophy className="w-4 h-4 text-secondary" />
               <span className="text-sm font-medium text-slate-200">Official Resale Marketplace</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight text-white mb-6">
              FIFA World Cup <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">2026</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Secure your tickets to history. The third phase of ticket sales is now officially open.
            </p>
          </div>

          {/* Decorative bottom fade */}
          <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent"></div>
        </section>

        {/* Matches Grid */}
        <section className="container mx-auto px-4 py-16 -mt-8 relative z-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold font-sans text-slate-900 dark:text-white mb-2">
                Available Matches
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Browse and purchase tickets for upcoming fixtures
              </p>
            </div>
            <div className="hidden md:block">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {matches?.length} matches found
              </span>
            </div>
          </div>

          {!matches || matches.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <Trophy className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No matches available</h3>
              <p className="text-slate-500 dark:text-slate-400">
                {result.error || "The database has not been seeded yet. Please connect your PostgreSQL database and run the seed script."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {matches.map((match: any) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

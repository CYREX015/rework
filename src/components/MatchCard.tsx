import { CalendarDays, MapPin } from "lucide-react";
import Link from "next/link";
import { Match } from "@prisma/client";

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const isSoldOut = match.availableTickets === 0;

  return (
    <div className="glass rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative group">
      {/* Decorative top bar */}
      <div className="h-2 w-full bg-gradient-to-r from-primary to-secondary"></div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold font-sans leading-tight">
            {match.teams}
          </h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            Available
          </span>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-slate-600 dark:text-slate-400 text-sm">
            <CalendarDays className="w-4 h-4 mr-2 text-primary/70" />
            <time dateTime={match.date.toISOString()}>
              {new Date(match.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </time>
          </div>
          
          <div className="flex items-center text-slate-600 dark:text-slate-400 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-primary/70" />
            <span>{match.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Price per ticket</p>
            <p className="text-2xl font-bold">${match.price.toLocaleString()}</p>
          </div>
          
          <div className="text-right">
            <p className="text-xs font-medium text-amber-600 dark:text-amber-500 mb-1">
              Only {match.availableTickets} left!
            </p>
            <Link 
              href={`/checkout/${match.id}`}
              className={`inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg shadow-sm transition-colors ${
                isSoldOut 
                  ? "bg-slate-200 text-slate-500 cursor-not-allowed dark:bg-slate-800 dark:text-slate-500"
                  : "bg-primary text-white hover:bg-blue-700 hover:shadow-md"
              }`}
            >
              {isSoldOut ? "Sold Out" : "Buy Tickets"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

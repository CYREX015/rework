"use client";

import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Trophy } from "lucide-react";

export default function Navbar() {
  const { isSignedIn, isLoaded } = useUser();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-blue-50 dark:bg-blue-950 p-2 rounded-full group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors">
            <Trophy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            FIFA <span className="text-blue-600 dark:text-blue-400">2026</span>
          </span>
        </Link>

        {/* Auth */}
        <div className="flex items-center gap-4">
          {!isLoaded ? (
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ) : isSignedIn ? (
            <div className="flex items-center gap-4">
              <Link
                href="/orders"
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                My Tickets
              </Link>
              <UserButton />
            </div>
          ) : (
            <SignInButton mode="modal">
              <button className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors rounded-full shadow-sm">
                Sign In
              </button>
            </SignInButton>
          )}
        </div>
      </div>
    </nav>
  );
}


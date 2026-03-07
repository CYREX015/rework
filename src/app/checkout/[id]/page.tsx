"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getMatchById, createMockOrder } from "../../actions";
import { ShieldCheck, ArrowLeft, Loader2, CreditCard } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const [match, setMatch] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMatch() {
      if (!params || !params.id) return;
      
      const result = await getMatchById(params.id as string);
      if (result.success && result.data) {
        setMatch(result.data);
      } else {
        setError("Match not found or unavailable.");
      }
      setLoading(false);
    }
    loadMatch();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col text-center justify-center">
        <Navbar />
        <h1 className="text-2xl font-bold text-red-500 mb-4">{error}</h1>
        <button onClick={() => router.push("/")} className="text-primary hover:underline">
          Return to Matches
        </button>
      </div>
    );
  }

  const totalPrice = match.price * quantity;

  const handlePurchase = async () => {
    setPurchasing(true);
    const result = await createMockOrder(match.id, quantity, totalPrice);
    setPurchasing(false);

    if (result.success) {
      alert("Success! Your mock ticket purchase is complete.");
      router.push("/orders");
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12 max-w-3xl">
        <button 
          onClick={() => router.push("/")}
          className="flex items-center text-sm font-medium text-slate-500 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Matches
        </button>

        <div className="glass rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
          <div className="bg-gradient-to-r from-primary to-blue-600 p-8 text-white">
            <h1 className="text-3xl font-bold font-sans mb-2">Secure Checkout</h1>
            <p className="text-blue-100 flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2" />
              100% Guaranteed Official Tickets
            </p>
          </div>

          <div className="p-8 space-y-8">
            {/* Match Summary */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800">
              <h2 className="text-sm uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-4">Selected Match</h2>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{match.teams}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-1">{match.venue}</p>
                  <p className="text-slate-500 dark:text-slate-500 text-sm">
                    {new Date(match.date).toLocaleDateString('en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Price per ticket</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${match.price.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Ticket Selection */}
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Number of Tickets
              </label>
              <div className="flex items-center gap-4">
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="block w-32 rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                >
                  {[...Array(Math.min(match.availableTickets, 10))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i === 0 ? 'Ticket' : 'Tickets'}
                    </option>
                  ))}
                </select>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {match.availableTickets} available
                </span>
              </div>
            </div>

            {/* Order Total Line */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 mt-8 flex justify-between items-center">
              <span className="text-lg font-medium text-slate-700 dark:text-slate-300">Total Purchase</span>
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${totalPrice.toLocaleString()}</span>
            </div>

            {/* Mock Payment Button (To be replaced by Stripe) */}
            <button
              onClick={handlePurchase}
              disabled={purchasing}
              className="w-full mt-6 py-4 px-6 flex items-center justify-center bg-primary hover:bg-blue-700 text-white text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {purchasing ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-6 h-6 mr-2" />
                  Complete Purchase securely
                </>
              )}
            </button>
            <p className="text-center text-xs text-slate-500 mt-4">
              By clicking "Complete Purchase", you agree to our Terms of Service and Ticketing Policy.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

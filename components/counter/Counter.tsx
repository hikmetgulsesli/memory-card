"use client";

import { useCounter } from "@/hooks/useCounter";
import { Button } from "@/components/ui/button";
import { Plus, Minus, RotateCcw } from "lucide-react";
import Link from "next/link";

export function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div className="min-h-screen bg-[#1e1b4b] flex flex-col items-center justify-center p-4">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-4 flex gap-4">
        <Link
          href="/"
          className="text-white/80 hover:text-white transition-colors duration-150 text-sm font-medium"
        >
          Ana Sayfaya Dön
        </Link>
        <Link
          href="#"
          className="text-white font-medium text-sm"
        >
          Counter
        </Link>
      </nav>

      {/* Counter Card */}
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full">
        <h1 className="text-2xl font-bold text-[#1e1b4b] text-center mb-8">
          Sayaç
        </h1>

        {/* Count Display */}
        <div className="text-center mb-8">
          <span
            className="text-6xl font-bold text-[#1e1b4b]"
            data-testid="count-display"
          >
            {count}
          </span>
        </div>

        {/* Button Controls */}
        <div className="flex flex-col gap-3">
          {/* Artır (Increment) Button */}
          <Button
            onClick={increment}
            aria-label="Artır"
            className="w-full h-12 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold rounded-lg transition-all duration-150 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Artır
          </Button>

          {/* Azalt (Decrement) Button */}
          <Button
            onClick={decrement}
            aria-label="Azalt"
            className="w-full h-12 bg-[#A78BFA] hover:bg-[#8B5CF6] text-white font-semibold rounded-lg transition-all duration-150 flex items-center justify-center gap-2"
          >
            <Minus className="w-5 h-5" />
            Azalt
          </Button>

          {/* Sıfırla (Reset) Button */}
          <Button
            onClick={reset}
            aria-label="Sıfırla"
            className="w-full h-12 bg-[#EF4444] hover:bg-[#DC2626] text-white font-semibold rounded-lg transition-all duration-150 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Sıfırla
          </Button>
        </div>
      </div>
    </div>
  );
}

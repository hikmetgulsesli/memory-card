"use client";

import { Card as CardType } from "@/lib/types";
import { HelpCircle } from "lucide-react";

interface CardProps {
  card: CardType;
  onClick: () => void;
  size?: "small" | "medium" | "large";
}

const sizeClasses = {
  small: "text-3xl",
  medium: "text-4xl",
  large: "text-5xl",
};

export function Card({ card, onClick, size = "medium" }: CardProps) {
  return (
    <div
      className={`card-flip-container cursor-pointer ${card.isFlipped || card.isMatched ? "flipped" : ""}`}
      onClick={onClick}
    >
      <div className="card-flip-inner w-full h-full">
        {/* Front - Hidden state */}
        <div className="card-flip-front w-full h-full bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-primary/10 flex items-center justify-center hover:shadow-md transition-shadow">
          <div className="w-1/2 h-1/2 bg-primary/10 rounded-full flex items-center justify-center text-primary/40">
            <HelpCircle className="w-1/2 h-1/2" />
          </div>
        </div>
        
        {/* Back - Revealed state */}
        <div
          className={`card-flip-back w-full h-full rounded-xl shadow-sm border-2 flex items-center justify-center ${
            card.isMatched
              ? "border-primary ring-4 ring-primary/20 bg-white dark:bg-slate-800"
              : "border-primary/10 bg-white dark:bg-slate-800"
          }`}
        >
          <span className={sizeClasses[size]}>{card.emoji}</span>
        </div>
      </div>
    </div>
  );
}

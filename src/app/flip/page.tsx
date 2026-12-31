"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export default function FlipPage() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <main className="flex h-screen items-center justify-center">
      <button
        type="button"
        onClick={() => setIsFlipped(!isFlipped)}
        className="h-48 w-72"
      >
        {/* 돌아가는 판 */}
        <span
          className={cn("relative block size-full", isFlipped && "opacity-50")}
        >
          {/* 뒷면 */}
          <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-amber-300 text-2xl">
            모양을 바꾸는 속성
          </span>
          {/* 앞면 */}
          <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-brand text-2xl text-white">
            transform
          </span>
        </span>
      </button>
    </main>
  );
}

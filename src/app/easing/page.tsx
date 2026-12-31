"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { cn } from "@/lib/cn";

const rows = [
  { name: "linear" },
  { name: "ease-in" },
  { name: "ease-out" },
  { name: "ease-in-out" },
];

export default function EasingPage() {
  const [isMoved, setIsMoved] = useState(false);

  return (
    <main className="space-y-6 p-10">
      <Button onClick={() => setIsMoved(!isMoved)}>움직이기</Button>
      {rows.map((row) => (
        <div key={row.name}>
          <p className="mb-2">{row.name}</p>
          <div
            className={cn(
              "size-12 rounded-full bg-brand",
              isMoved && "translate-x-120",
            )}
          />
        </div>
      ))}
    </main>
  );
}

"use client";

import { useState } from "react";
import { dishes, formatPrice } from "@/lib/data";

const MIN = 4;
const MAX = 40;
const cheapest = Math.min(...dishes.map((d) => d.price));

export function TeamOrder() {
  const [people, setPeople] = useState(12);

  return (
    <div>
      <label htmlFor="people" className="flex items-baseline gap-4 font-bold">
        <span className="font-display text-8xl leading-none font-normal tabular-nums">
          {people}
        </span>
        <span className="text-xl">hungry people</span>
      </label>
      <input
        id="people"
        type="range"
        min={MIN}
        max={MAX}
        value={people}
        onChange={(e) => setPeople(Number(e.target.value))}
        className="mt-6 h-11 w-full cursor-pointer accent-tomato"
      />

      <div aria-hidden className="mt-4 grid grid-cols-10 gap-2">
        {Array.from({ length: MAX }, (_, i) => (
          <span
            key={i}
            className={`flex aspect-[4/3] justify-center rounded-[28%] transition-colors duration-300 ${i < people ? "bg-cream" : "bg-ink/10"}`}
          >
            <span
              className={`h-full w-2/5 transition-colors duration-300 ${i < people ? "bg-tomato" : "bg-transparent"}`}
            />
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p className="text-xl" aria-live="polite">
          From <strong className="tabular-nums">{formatPrice(people * cheapest)}</strong> in total
        </p>
        <a
          href="tel:+15550100142"
          className="rounded-full bg-tomato px-7 py-4 font-bold text-white transition-colors hover:bg-tomato-deep"
        >
          Call with your order
        </a>
      </div>
    </div>
  );
}

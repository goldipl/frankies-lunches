"use client";

import Image from "next/image";
import { useState } from "react";
import { dishes, formatPrice } from "@/lib/data";
import { AddToBag } from "./AddToBag";

/** A list of dish names. The chosen one opens up and shows its photo. */
export function MenuPicker() {
  const [activeId, setActiveId] = useState(dishes[0].id);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <ul className="border-t-2 border-ink">
        {dishes.map((dish) => {
          const active = dish.id === activeId;
          return (
            <li key={dish.id} className="border-b-2 border-ink py-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`dish-${dish.id}`}
                  onClick={() => setActiveId(dish.id)}
                  className="group flex min-w-0 flex-1 items-baseline justify-between gap-4 py-1 text-left"
                >
                  <span
                    className={`font-display text-[1.7rem] leading-tight transition-transform duration-300 sm:text-5xl ${active ? "text-tomato" : "group-hover:translate-x-3"}`}
                  >
                    {dish.name}
                  </span>
                  <span className="text-lg font-bold tabular-nums">{formatPrice(dish.price)}</span>
                </button>
                <AddToBag id={dish.id} name={dish.name} />
              </div>
              <div
                id={`dish-${dish.id}`}
                className={`grid transition-[grid-template-rows] duration-300 ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                inert={!active}
              >
                <div className="overflow-hidden">
                  <p className="max-w-md pt-2 pb-1 text-lg">{dish.description}</p>
                  <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-4xl lg:hidden">
                    <Image
                      src={dish.image}
                      alt={dish.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden min-h-[36rem] overflow-hidden rounded-[5rem] bg-mustard lg:block">
        {dishes.map((dish) => (
          <Image
            key={dish.id}
            src={dish.image}
            alt={dish.id === activeId ? dish.alt : ""}
            fill
            sizes="45vw"
            className={`object-cover transition-[opacity,scale] duration-500 ${dish.id === activeId ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}

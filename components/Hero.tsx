"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { formatPrice, signatureBox } from "@/lib/data";
import { useBag } from "./BagProvider";
import { Header } from "./Header";

const LunchBoxScene = dynamic(() => import("./LunchBoxScene"), { ssr: false });

export function Hero() {
  const [open, setOpen] = useState(false);
  const { add } = useBag();
  const toggle = () => setOpen((v) => !v);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-tomato pb-12 text-white lg:h-[clamp(40rem,62vw,64rem)] lg:pb-0"
    >
      <Header />

      <h1 className="mt-8 text-center font-display text-cream text-[19.5vw] leading-[0.95] lg:mt-6 lg:text-[min(10.9vw,13.5rem)] lg:whitespace-nowrap">
        Lunch, unboxed.
      </h1>

      <div className="relative h-[390px] sm:h-[520px] lg:absolute lg:inset-0 lg:h-auto">
        {/* The plate */}
        <div className="absolute top-8 left-1/2 -z-10 aspect-square w-[112vw] -translate-x-1/2 rounded-full bg-tomato-deep sm:w-[80vw] lg:top-[37%] lg:w-[min(54vw,58rem)]" />
        <LunchBoxScene open={open} onToggle={toggle} />
      </div>

      <div className="relative z-10 mx-5 -mt-2 rounded-4xl bg-cream p-6 text-ink sm:mx-10 lg:absolute lg:bottom-10 lg:left-10 lg:m-0 lg:w-[17vw] lg:max-w-72 lg:bg-transparent lg:p-0 lg:text-white">
        {open ? (
          <>
            <h2 className="text-xl font-extrabold">{signatureBox.name}</h2>
            <p className="mt-2 leading-snug">
              Cheeseburger, a handful of fries, tomato and cucumber salad.
            </p>
          </>
        ) : (
          <p className="text-lg leading-snug font-medium">
            Sandwiches, bowls and hot plates, cooked this morning and boxed for your break.
          </p>
        )}
      </div>

      <div className="relative z-10 mt-5 flex flex-col gap-3 px-5 text-center sm:px-10 lg:absolute lg:right-10 lg:bottom-10 lg:mt-0 lg:items-end lg:p-0">
        {open ? (
          <button
            type="button"
            onClick={() => add(signatureBox.id)}
            className="rounded-full bg-cream px-6 py-4 font-bold text-tomato transition-colors hover:bg-mustard hover:text-ink"
          >
            Add for {formatPrice(signatureBox.price)}
          </button>
        ) : (
          <a
            href="#menu"
            className="rounded-full bg-cream px-6 py-4 font-bold text-tomato transition-colors hover:bg-mustard hover:text-ink"
          >
            See the menu
          </a>
        )}
        <button
          type="button"
          onClick={toggle}
          className="rounded-full border-2 border-white px-6 py-3.5 font-bold transition-colors hover:bg-white hover:text-tomato"
        >
          {open ? "Close the box" : "Open the box"}
        </button>
      </div>
    </section>
  );
}

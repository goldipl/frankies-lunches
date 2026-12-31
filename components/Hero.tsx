"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Header } from "./Header";

const LunchBoxScene = dynamic(() => import("./LunchBoxScene"), { ssr: false });

export function Hero() {
  const [open, setOpen] = useState(false);

  // Sits beside "Order now" on wide screens and under the box on small ones.
  const boxButton = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="rounded-full border border-white/60 bg-tomato-deep/60 px-7 py-4 font-bold transition-colors hover:bg-tomato-deep"
    >
      {open ? "Close the box" : "Open the box"}
    </button>
  );

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-tomato bg-[radial-gradient(ellipse_at_68%_35%,#dc2430_0%,#c5121d_42%,#9d0b15_100%)] text-white"
    >
      <Header />

      <div className="pointer-events-none relative z-10 mx-auto max-w-[1400px] px-5 pt-12 sm:px-10 lg:pt-28 lg:pb-32">
        <div className="pointer-events-auto max-w-md lg:max-w-[27rem]">
          <h1 className="text-5xl leading-[1.02] tracking-tight italic sm:text-6xl xl:text-7xl">
            <span className="font-normal">Lunch worth</span>{" "}
            <span className="font-extrabold">leaving your desk for.</span>
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-snug">
            Sandwiches, bowls and hot plates, cooked this morning and boxed for your break.
          </p>
          <div className="mt-7 flex items-center gap-3">
            <a
              href="#menu"
              className="group inline-flex items-center gap-4 rounded-full bg-cream px-7 py-4 font-bold text-tomato transition-colors hover:bg-mustard hover:text-ink"
            >
              Order now
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="hidden lg:block">{boxButton}</div>
          </div>
        </div>
      </div>

      <div className="relative h-[400px] mask-[linear-gradient(#000_82%,transparent)] sm:h-[480px] lg:absolute lg:inset-0 lg:h-auto lg:mask-none">
        <LunchBoxScene open={open} onToggle={() => setOpen((v) => !v)} />
      </div>

      <div className="relative z-10 text-center lg:hidden">{boxButton}</div>

      <p
        aria-hidden
        className="pointer-events-none relative z-10 mt-8 -mb-[0.262em] text-center font-display text-[14.2vw] leading-[1.1] whitespace-nowrap text-cream select-none"
      >
        Lunch Break
      </p>
    </section>
  );
}

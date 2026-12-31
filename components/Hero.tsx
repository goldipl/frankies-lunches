"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowRight, ConciergeBell, MapPin } from "lucide-react";
import { Header } from "./Header";

const LunchBoxScene = dynamic(() => import("./LunchBoxScene"), { ssr: false });

export function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-tomato bg-[radial-gradient(ellipse_at_68%_35%,#dc2430_0%,#c5121d_42%,#9d0b15_100%)] text-white"
    >
      <Header />

      <div className="pointer-events-none relative z-10 mx-auto max-w-[1400px] px-5 pt-12 sm:px-10 lg:pt-16">
        <div className="pointer-events-auto max-w-md lg:max-w-[27rem]">
          <h1 className="text-5xl leading-[1.02] tracking-tight italic sm:text-6xl xl:text-7xl">
            <span className="font-normal">Lunch worth</span>{" "}
            <span className="font-extrabold">leaving your desk for.</span>
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-snug">
            Sandwiches, bowls and hot plates, cooked this morning and boxed for your break.
          </p>
          <a
            href="#menu"
            className="group mt-7 inline-flex items-center gap-4 rounded-full bg-cream px-7 py-4 font-bold text-tomato transition-colors hover:bg-mustard hover:text-ink"
          >
            Order now
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="relative h-[400px] mask-[linear-gradient(#000_82%,transparent)] sm:h-[480px] lg:absolute lg:inset-0 lg:h-auto lg:mask-none">
        <LunchBoxScene open={open} onToggle={() => setOpen((v) => !v)} />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex max-w-[1400px] flex-wrap items-end gap-6 px-5 sm:px-10 lg:pt-10">
        <dl className="pointer-events-auto order-2 flex gap-3 lg:order-1">
          <div className="flex w-40 flex-col rounded-2xl bg-cream p-4 text-tomato">
            <ConciergeBell className="size-7" strokeWidth={1.75} aria-hidden />
            <dt className="order-3 text-sm font-semibold">Lunches a day</dt>
            <dd className="mt-2 text-4xl font-extrabold tracking-tight">500+</dd>
          </div>
          <div className="flex w-40 flex-col rounded-2xl border border-white/50 p-4">
            <MapPin className="size-7" strokeWidth={1.75} aria-hidden />
            <dt className="order-3 text-sm font-semibold">Kitchens in town</dt>
            <dd className="mt-2 text-4xl font-extrabold tracking-tight">3</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="pointer-events-auto order-1 mx-auto rounded-full border border-white/60 bg-tomato-deep/60 px-6 py-3 font-bold transition-colors hover:bg-tomato-deep lg:order-2 lg:mx-0"
        >
          {open ? "Close the box" : "Open the box"}
        </button>
      </div>

      <p
        aria-hidden
        className="pointer-events-none relative z-10 mt-8 -mb-[0.262em] text-center font-display text-[14.2vw] leading-[1.1] whitespace-nowrap text-cream select-none"
      >
        Lunch Break
      </p>
    </section>
  );
}

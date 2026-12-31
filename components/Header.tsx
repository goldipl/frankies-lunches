"use client";

import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useBag } from "./BagProvider";
import { Logo } from "./Logo";

const links = [
  ["Home", "#home"],
  ["Menu", "#menu"],
  ["About", "#about"],
  ["Locations", "#locations"],
  ["Contact", "#contact"],
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const bag = useBag();

  return (
    <header className="relative z-30 mx-auto flex max-w-[1400px] items-center justify-between px-5 pt-6 text-white sm:px-10">
      <Logo />

      <nav
        id="site-nav"
        aria-label="Main"
        className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-5 top-full mt-3 flex-col rounded-3xl bg-cream p-4 text-ink shadow-2xl md:static md:mt-0 md:flex md:flex-row md:gap-9 md:bg-transparent md:p-0 md:text-white md:shadow-none`}
      >
        {links.map(([label, href], i) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            className={`px-3 py-3 font-semibold decoration-2 underline-offset-8 hover:underline md:px-0 ${i === 0 ? "md:underline" : ""}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={bag.open}
          aria-label={`Open bag, ${bag.count} items`}
          className="relative grid size-11 place-items-center rounded-full hover:bg-white/10"
        >
          <ShoppingBag className="size-6" strokeWidth={1.75} />
          <span className="absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-mustard px-1 text-xs font-extrabold text-ink tabular-nums">
            {bag.count}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="grid size-11 place-items-center rounded-full hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

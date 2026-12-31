"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useBag } from "./BagProvider";
import { Logo } from "./Logo";

const links = [
  ["Menu", "#menu"],
  ["Our day", "#day"],
  ["Teams", "#teams"],
  ["Kitchens", "#kitchens"],
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const bag = useBag();

  return (
    <header className="relative z-30 grid grid-cols-[1fr_auto_1fr] items-center px-5 pt-5 text-white sm:px-10">
      <div>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="-ml-2 grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-5 top-full mt-3 flex-col rounded-3xl bg-cream p-5 text-ink lg:static lg:mt-0 lg:flex lg:flex-row lg:gap-7 lg:bg-transparent lg:p-0 lg:text-white`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="py-3 font-bold decoration-2 underline-offset-8 hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      <Logo />

      <button
        type="button"
        onClick={bag.open}
        aria-label={`Open bag, ${bag.count} items`}
        className="flex h-11 items-center gap-3 justify-self-end rounded-full bg-cream pr-1.5 pl-5 font-bold text-ink transition-colors hover:bg-white"
      >
        Bag
        <span className="grid h-8 min-w-8 place-items-center rounded-full bg-mustard px-2 text-sm tabular-nums">
          {bag.count}
        </span>
      </button>
    </header>
  );
}

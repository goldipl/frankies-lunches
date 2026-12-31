"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice, items as catalogue } from "@/lib/data";

type Bag = {
  count: number;
  add: (id: string) => void;
  open: () => void;
};

const BagContext = createContext<Bag | null>(null);

export function useBag() {
  const bag = useContext(BagContext);
  if (!bag) throw new Error("useBag must be used inside BagProvider");
  return bag;
}

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const change = (id: string, by: number) =>
    setItems((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + by) }));

  const count = Object.values(items).reduce((sum, n) => sum + n, 0);
  const lines = catalogue.filter((d) => items[d.id]);
  const total = lines.reduce((sum, d) => sum + d.price * items[d.id], 0);

  const value = useMemo<Bag>(
    () => ({ count, add: (id) => change(id, 1), open: () => setIsOpen(true) }),
    [count],
  );

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  return (
    <BagContext.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="bag-title"
        onClose={() => setIsOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-cream text-ink backdrop:bg-ink/60"
      >
        <div className="flex h-full flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 id="bag-title" className="font-display text-3xl text-tomato">
              Your bag
            </h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close bag"
              className="grid size-11 place-items-center rounded-full hover:bg-ink/5"
            >
              <X className="size-5" />
            </button>
          </div>

          {lines.length === 0 ? (
            <p className="mt-8 text-ink/75">Nothing in here yet. Add a dish from the menu.</p>
          ) : (
            <ul className="mt-6 flex-1 divide-y divide-ink/15 overflow-y-auto">
              {lines.map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-bold">{d.name}</p>
                    <p className="text-sm text-ink/75 tabular-nums">{formatPrice(d.price)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => change(d.id, -1)}
                      aria-label={`Remove one ${d.name}`}
                      className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-8 text-center font-bold tabular-nums">{items[d.id]}</span>
                    <button
                      type="button"
                      onClick={() => change(d.id, 1)}
                      aria-label={`Add one ${d.name}`}
                      className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {lines.length > 0 && (
            <div className="border-t border-ink/15 pt-6">
              <p className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </p>
              <a
                href="tel:+15550100142"
                className="mt-5 block rounded-full bg-tomato py-4 text-center font-bold text-white transition-colors hover:bg-tomato-deep"
              >
                Call to order
              </a>
            </div>
          )}
        </div>
      </dialog>
    </BagContext.Provider>
  );
}

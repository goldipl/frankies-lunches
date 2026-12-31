"use client";

import { Plus } from "lucide-react";
import { useBag } from "./BagProvider";

export function AddToBag({ id, name }: { id: string; name: string }) {
  const { add } = useBag();
  return (
    <button
      type="button"
      onClick={() => add(id)}
      aria-label={`Add ${name} to bag`}
      className="grid size-12 shrink-0 place-items-center rounded-full bg-tomato text-white transition-[background-color,scale] hover:bg-tomato-deep active:scale-90"
    >
      <Plus className="size-5" strokeWidth={2.5} />
    </button>
  );
}

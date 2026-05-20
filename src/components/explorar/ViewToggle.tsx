"use client";

import { LayoutGrid, List } from "lucide-react";

interface Props {
  view: "grid" | "list";
  onChange: (view: "grid" | "list") => void;
}

export function ViewToggle({ view, onChange }: Props) {
  return (
    <div className="flex items-center gap-1 bg-surface-900 rounded-lg p-1 border border-surface-700">
      <button
        onClick={() => onChange("grid")}
        className={`p-2 rounded-md transition-colors ${
          view === "grid" ? "bg-surface-800 text-surface-100" : "text-surface-400 hover:text-surface-100"
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
      </button>
      <button
        onClick={() => onChange("list")}
        className={`p-2 rounded-md transition-colors ${
          view === "list" ? "bg-surface-800 text-surface-100" : "text-surface-400 hover:text-surface-100"
        }`}
      >
        <List className="w-4 h-4" />
      </button>
    </div>
  );
}

"use client";

import { Search, SlidersHorizontal } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onToggleFilters: () => void;
}

export function SearchBar({ value, onChange, onToggleFilters }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Buscar campanhas por nome, categoria, proponente..."
          className="input-field pl-11"
        />
      </div>
      <button onClick={onToggleFilters} className="btn-secondary px-4 py-3">
        <SlidersHorizontal className="w-4 h-4" />
        Filtros
      </button>
    </div>
  );
}

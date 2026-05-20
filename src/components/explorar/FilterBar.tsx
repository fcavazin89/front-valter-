"use client";

import type { CampaignStatus, Category, Network } from "@/types";

interface Filters {
  status: CampaignStatus | "";
  category: Category | "";
  network: Network | "";
}

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const STATUS_OPTIONS = [
  { value: "", label: "Todos Status" },
  { value: "fundraising", label: "Captação" },
  { value: "voting", label: "Em Votação" },
  { value: "approved", label: "Aprovada" },
  { value: "refunded", label: "Reembolsada" },
  { value: "expired", label: "Expirada" },
];

const CATEGORY_OPTIONS = [
  { value: "", label: "Todas Categorias" },
  { value: "tecnologia", label: "Tecnologia" },
  { value: "arte", label: "Arte" },
  { value: "musica", label: "Música" },
  { value: "jogos", label: "Jogos" },
  { value: "educacao", label: "Educação" },
  { value: "social", label: "Social" },
  { value: "outro", label: "Outro" },
];

const NETWORK_OPTIONS = [
  { value: "", label: "Todas Redes" },
  { value: "ethereum", label: "Ethereum" },
  { value: "polygon", label: "Polygon" },
  { value: "base", label: "Base" },
];

export function FilterBar({ filters, onChange }: Props) {
  const update = (key: keyof Filters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={filters.status}
        onChange={(e) => update("status", e.target.value)}
        className="input-field w-auto min-w-[140px]"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={filters.category}
        onChange={(e) => update("category", e.target.value)}
        className="input-field w-auto min-w-[160px]"
      >
        {CATEGORY_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={filters.network}
        onChange={(e) => update("network", e.target.value)}
        className="input-field w-auto min-w-[140px]"
      >
        {NETWORK_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

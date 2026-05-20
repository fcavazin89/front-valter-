"use client";

import { useState } from "react";
import { useCampaigns } from "@/lib/web3/hooks";
import { CampaignCard } from "@/components/explorar/CampaignCard";
import { SearchBar } from "@/components/explorar/SearchBar";
import { FilterBar } from "@/components/explorar/FilterBar";
import { ViewToggle } from "@/components/explorar/ViewToggle";
import { SearchX } from "lucide-react";

export default function ExplorarPage() {
  const { data: campaigns, isLoading } = useCampaigns();
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState({
    status: "",
    category: "",
    network: "",
  });

  const filtered = campaigns?.filter((c) => {
    if (search) {
      const q = search.toLowerCase();
      if (!c.title.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) {
        return false;
      }
    }
    if (filters.status && c.status !== filters.status) return false;
    if (filters.category && c.category !== filters.category) return false;
    if (filters.network && c.network !== filters.network) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-surface-50">Explorar Campanhas</h1>
        <p className="text-surface-400 mt-1">Descubra projetos inovadores e apoie suas ideias favoritas</p>
      </div>

      <SearchBar value={search} onChange={setSearch} onToggleFilters={() => setShowFilters(!showFilters)} />

      {showFilters && <FilterBar filters={filters} onChange={setFilters} />}

      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-400">
          {filtered?.length ?? 0} campanha(s) encontrada(s)
        </p>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card space-y-4">
              <div className="skeleton h-48 w-full" />
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : filtered?.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <SearchX className="w-16 h-16 text-surface-600 mx-auto" />
          <h3 className="text-xl font-semibold text-surface-400">Nenhuma campanha encontrada</h3>
          <p className="text-surface-500">Tente ajustar seus filtros ou termos de busca</p>
        </div>
      ) : (
        <div className={view === "grid"
          ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4"
        }>
          {filtered?.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import type { RewardTier } from "@/types";
import { formatCurrency } from "@/lib/utils/format";
import { Check, ChevronDown, Package } from "lucide-react";
import { useState } from "react";

interface Props {
  tiers: RewardTier[];
  selectedTier: string | null;
  onSelect: (tierId: string) => void;
}

export function RewardTiers({ tiers, selectedTier, onSelect }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="card space-y-4">
      <h3 className="font-semibold text-surface-50">Recompensas</h3>
      <p className="text-sm text-surface-400">Escolha um tier para apoiar e ganhar recompensas exclusivas</p>

      <div className="space-y-3">
        {tiers.map((tier) => {
          const isSelected = selectedTier === tier.id;
          const isExpanded = expanded === tier.id;

          return (
            <button
              key={tier.id}
              onClick={() => {
                onSelect(tier.id);
                setExpanded(isExpanded ? null : tier.id);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                isSelected
                  ? "border-primary-500 bg-primary-500/10"
                  : "border-surface-700 bg-surface-900/50 hover:border-surface-600"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${isSelected ? "bg-primary-500/20" : "bg-surface-800"}`}>
                    <Package className={`w-5 h-5 ${isSelected ? "text-primary-400" : "text-surface-400"}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-surface-50">{tier.name}</h4>
                    <p className="text-sm text-surface-400 mt-0.5">{tier.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary-400">
                    {formatCurrency(tier.minContribution)} USD
                  </span>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-surface-400" /> : <ChevronDown className="w-4 h-4 text-surface-400 -rotate-90" />}
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-surface-700 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-surface-400">Estoque disponível</span>
                    <span className={tier.stock > 10 ? "text-accent-400" : "text-red-400"}>
                      {tier.stock} unidades
                    </span>
                  </div>
                  {isSelected && (
                    <div className="flex items-center gap-2 text-sm text-accent-400">
                      <Check className="w-4 h-4" /> Tier selecionado
                    </div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

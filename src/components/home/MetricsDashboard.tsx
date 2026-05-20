"use client";

import { useGlobalStats } from "@/lib/web3/hooks";
import { formatUSD } from "@/lib/utils/format";
import { TrendingUp, Users, Shield, Activity, DollarSign } from "lucide-react";

const METRICS = [
  { key: "tvl", label: "TVL (Total Value Locked)", icon: DollarSign },
  { key: "activeCampaigns", label: "Campanhas Ativas", icon: Activity },
  { key: "treasuryBalance", label: "Tesouro DAO", icon: Shield },
  { key: "agtHolders", label: "Holders $AGT", icon: Users },
  { key: "volume30d", label: "Volume 30d", icon: TrendingUp },
] as const;

export function MetricsDashboard() {
  const { data: stats, isLoading } = useGlobalStats();

  if (isLoading) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {METRICS.map((m) => (
            <div key={m.key} className="card space-y-3">
              <div className="skeleton h-4 w-20" />
              <div className="skeleton h-8 w-24" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!stats) return null;

  const values: Record<string, string> = {
    tvl: formatUSD(stats.tvl),
    activeCampaigns: String(stats.activeCampaigns),
    treasuryBalance: formatUSD(stats.treasuryBalance),
    agtHolders: stats.agtHolders.toLocaleString(),
    volume30d: formatUSD(stats.volume30d),
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {METRICS.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.key} className="card space-y-2 group hover:border-primary-500/30 transition-colors">
              <div className="flex items-center gap-2 text-surface-400 text-xs">
                <Icon className="w-3.5 h-3.5 text-primary-400" />
                {m.label}
              </div>
              <p className="text-xl md:text-2xl font-bold text-surface-50">
                {values[m.key]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { useWallet, useUserCampaigns } from "@/lib/web3/hooks";
import { formatUSD, percentage, statusLabel, statusColor, timeRemaining } from "@/lib/utils/format";
import { MetricsCard } from "@/components/dashboard/MetricsCard";
import { CampaignCard } from "@/components/explorar/CampaignCard";
import { TrendingUp, DollarSign, Users, Wallet, ExternalLink, RefreshCw, Shield } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { address, isConnected } = useWallet();
  const { data: campaigns, isLoading } = useUserCampaigns(address);

  if (!isConnected) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center space-y-4">
        <Wallet className="w-16 h-16 text-surface-600 mx-auto" />
        <h2 className="text-2xl font-bold text-surface-400">Conecte sua Carteira</h2>
        <p className="text-surface-500">Conecte sua carteira para gerenciar suas campanhas</p>
      </div>
    );
  }

  const activeCampaigns = campaigns?.filter((c) => c.status === "fundraising" || c.status === "voting") ?? [];
  const totalRaised = campaigns?.reduce((acc, c) => acc + c.raised, 0n) ?? 0n;
  const totalSupporters = campaigns?.reduce((acc, c) => acc + c.supportersCount, 0) ?? 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-50">Dashboard</h1>
          <p className="text-surface-400 text-sm mt-1">Gerencie suas campanhas e saques</p>
        </div>
        <Link href="/wizard" className="btn-primary">
          Criar Nova Campanha
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricsCard
          icon={TrendingUp}
          label="Campanhas Ativas"
          value={String(activeCampaigns.length)}
          sub={`de ${campaigns?.length ?? 0} total`}
        />
        <MetricsCard
          icon={DollarSign}
          label="Total Captado"
          value={formatUSD(totalRaised)}
        />
        <MetricsCard
          icon={Users}
          label="Total Apoiadores"
          value={String(totalSupporters)}
        />
        <MetricsCard
          icon={RefreshCw}
          label="Em Votação DAO"
          value={String(campaigns?.filter((c) => c.status === "voting").length ?? 0)}
        />
      </div>

      <div>
        <h2 className="text-xl font-bold text-surface-50 mb-4">Minhas Campanhas</h2>
        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="card space-y-4">
                <div className="skeleton h-48 w-full" />
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton h-4 w-full" />
              </div>
            ))}
          </div>
        ) : campaigns?.length === 0 ? (
          <div className="card text-center py-12 space-y-3">
            <p className="text-surface-400">Você ainda não criou nenhuma campanha</p>
            <Link href="/wizard" className="btn-primary inline-flex">
              Criar Primeira Campanha
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {campaigns?.map((campaign) => (
              <div key={campaign.id} className="card group glass-hover">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-surface-50 group-hover:text-primary-400 transition-colors">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-surface-400 mt-0.5">Criada em {new Date(Number(campaign.createdAt) * 1000).toLocaleDateString()}</p>
                  </div>
                  <span className={statusColor(campaign.status)}>{statusLabel(campaign.status)}</span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-surface-400">{formatUSD(campaign.raised)}</span>
                    <span className="text-surface-300">{percentage(campaign.raised, campaign.hardCap).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                      style={{ width: `${Math.min(percentage(campaign.raised, campaign.hardCap), 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-surface-500">
                    <span>{campaign.supportersCount} apoiadores</span>
                    <span>{timeRemaining(campaign.deadline)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-surface-700">
                  <Link href={`/campanha/${campaign.id}`} className="btn-ghost text-xs">
                    <ExternalLink className="w-3 h-3" /> Ver Campanha
                  </Link>
                  {campaign.status === "approved" && (
                    <button className="btn-primary text-xs py-1.5 px-3">
                      <Shield className="w-3 h-3" /> Solicitar Liberação
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

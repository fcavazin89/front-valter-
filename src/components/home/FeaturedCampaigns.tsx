"use client";

import { useCampaigns } from "@/lib/web3/hooks";
import { CampaignCard } from "@/components/explorar/CampaignCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturedCampaigns() {
  const { data: campaigns, isLoading } = useCampaigns();

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-surface-50">Campanhas em Destaque</h2>
          <p className="text-surface-400 text-sm mt-1">Projetos com maior engajamento da comunidade</p>
        </div>
        <Link href="/explorar" className="btn-ghost text-sm">
          Ver Todas <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card space-y-4">
              <div className="skeleton h-48 w-full" />
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns?.slice(0, 3).map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </section>
  );
}

"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useCampaign } from "@/lib/web3/hooks";
import { CampaignBanner } from "@/components/campanha/CampaignBanner";
import { ProgressSection } from "@/components/campanha/ProgressBar";
import { RewardTiers } from "@/components/campanha/RewardTiers";
import { ContributionModule } from "@/components/campanha/ContributionModule";
import { CampaignTabs } from "@/components/campanha/CampaignTabs";
import { shortenAddress } from "@/lib/utils/format";
import { ArrowLeft, ExternalLink, User } from "lucide-react";
import Link from "next/link";

export default function CampaignDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: campaign, isLoading } = useCampaign(id);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="skeleton h-64 w-full rounded-2xl" />
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton h-4 w-1/2" />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="skeleton h-40" />
            <div className="skeleton h-40" />
          </div>
          <div className="skeleton h-80" />
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-surface-400">Campanha não encontrada</h2>
        <Link href="/explorar" className="btn-primary mt-6 inline-flex">
          <ArrowLeft className="w-4 h-4" /> Voltar para Explorar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <Link href="/explorar" className="btn-ghost text-sm inline-flex w-fit">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </Link>

      <CampaignBanner campaign={campaign} />

      <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-surface-50">{campaign.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-surface-400">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {shortenAddress(campaign.owner)}
            </span>
            <a href="#" className="flex items-center gap-1 hover:text-primary-400 transition-colors">
              <ExternalLink className="w-3.5 h-3.5" />
              Ver Contrato
            </a>
          </div>
        </div>
      </div>

      <p className="text-surface-300 leading-relaxed">{campaign.description}</p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ProgressSection campaign={campaign} />
          <RewardTiers
            tiers={campaign.tiers}
            selectedTier={selectedTier}
            onSelect={setSelectedTier}
          />
          <CampaignTabs />
        </div>

        <div className="space-y-6">
          <ContributionModule
            tiers={campaign.tiers}
            selectedTier={selectedTier}
          />
        </div>
      </div>
    </div>
  );
}

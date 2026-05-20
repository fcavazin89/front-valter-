"use client";

import type { Campaign } from "@/types";
import { formatUSD, timeRemaining, percentage, statusLabel, statusColor } from "@/lib/utils/format";
import { Users, Clock, Wallet } from "lucide-react";
import Link from "next/link";

interface Props {
  campaign: Campaign;
}

export function CampaignCard({ campaign }: Props) {
  const progress = percentage(campaign.raised, campaign.hardCap);

  return (
    <Link href={`/campanha/${campaign.id}`} className="card group glass-hover overflow-hidden">
      <div className="relative h-48 -mx-6 -mt-6 mb-4 bg-gradient-to-br from-primary-900/50 to-surface-900 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl opacity-20">
            {campaign.category === "educacao" ? "📚" :
             campaign.category === "arte" ? "🎨" :
             campaign.category === "jogos" ? "🎮" :
             campaign.category === "musica" ? "🎵" :
             campaign.category === "tecnologia" ? "💻" : "🌐"}
          </div>
        </div>
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={statusColor(campaign.status)}>{statusLabel(campaign.status)}</span>
          <span className="badge bg-surface-900/80 text-surface-300 text-xs border border-surface-700">
            {campaign.network}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-surface-50 group-hover:text-primary-400 transition-colors line-clamp-2">
          {campaign.title}
        </h3>

        <p className="text-sm text-surface-400 line-clamp-2">{campaign.description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-surface-400">{formatUSD(campaign.raised)}</span>
            <span className="text-surface-300 font-medium">{progress.toFixed(1)}%</span>
          </div>
          <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-surface-500">
            <span className="flex items-center gap-1">
              <Wallet className="w-3 h-3" />
              Meta: {formatUSD(campaign.hardCap)}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {campaign.supportersCount}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {timeRemaining(campaign.deadline)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

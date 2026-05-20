import type { Campaign } from "@/types";
import { formatUSD, timeRemaining, percentage, statusLabel, statusColor } from "@/lib/utils/format";
import { shortenAddress } from "@/lib/utils/format";
import { MapPin, Clock, Users, Wallet } from "lucide-react";

interface Props {
  campaign: Campaign;
}

export function CampaignBanner({ campaign }: Props) {
  const progress = percentage(campaign.raised, campaign.hardCap);

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div className="h-64 bg-gradient-to-br from-primary-900 via-surface-900 to-surface-950 flex items-center justify-center">
        <div className="text-8xl opacity-10">
          {campaign.category === "educacao" ? "📚" :
           campaign.category === "arte" ? "🎨" :
           campaign.category === "jogos" ? "🎮" :
           campaign.category === "musica" ? "🎵" :
           campaign.category === "tecnologia" ? "💻" : "🌐"}
        </div>
      </div>
      <div className="absolute top-4 left-4 flex gap-2">
        <span className={statusColor(campaign.status)}>{statusLabel(campaign.status)}</span>
        <span className="badge bg-surface-900/80 text-surface-300 text-xs border border-surface-700">
          {campaign.network}
        </span>
      </div>
    </div>
  );
}

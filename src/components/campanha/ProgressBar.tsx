import type { Campaign } from "@/types";
import { formatUSD, percentage, timeRemaining } from "@/lib/utils/format";
import { TrendingUp, Target, Clock } from "lucide-react";

interface Props {
  campaign: Campaign;
}

export function ProgressSection({ campaign }: Props) {
  const progress = percentage(campaign.raised, campaign.hardCap);

  return (
    <div className="card space-y-4">
      <h3 className="font-semibold text-surface-50">Progresso da Captação</h3>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-surface-400">Arrecadado</span>
          <span className="text-surface-100 font-bold">{formatUSD(campaign.raised)}</span>
        </div>
        <div className="w-full h-3 bg-surface-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-surface-500">
          <span>{progress.toFixed(1)}%</span>
          <span>Meta: {formatUSD(campaign.hardCap)}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-2">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-surface-400 text-xs mb-1">
            <Target className="w-3 h-3" />
            Soft Cap
          </div>
          <p className="text-sm font-semibold text-surface-50">{formatUSD(campaign.softCap)}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-surface-400 text-xs mb-1">
            <TrendingUp className="w-3 h-3" />
            Apoiadores
          </div>
          <p className="text-sm font-semibold text-surface-50">{campaign.supportersCount}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-surface-400 text-xs mb-1">
            <Clock className="w-3 h-3" />
            Prazo
          </div>
          <p className="text-sm font-semibold text-surface-50">{timeRemaining(campaign.deadline)}</p>
        </div>
      </div>
    </div>
  );
}

import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
}

export function MetricsCard({ icon: Icon, label, value, sub }: Props) {
  return (
    <div className="card space-y-2">
      <div className="flex items-center gap-2 text-surface-400 text-xs">
        <Icon className="w-3.5 h-3.5 text-primary-400" />
        {label}
      </div>
      <p className="text-2xl font-bold text-surface-50">{value}</p>
      {sub && <p className="text-xs text-surface-500">{sub}</p>}
    </div>
  );
}

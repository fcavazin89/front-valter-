"use client";

import { useWallet } from "@/lib/web3/hooks";
import { SUPPORTED_CHAINS } from "@/lib/web3/config";
import { AlertTriangle } from "lucide-react";

export function NetworkBadge() {
  const { chain, isConnected } = useWallet();

  if (!isConnected || !chain) return null;

  const supported = SUPPORTED_CHAINS.find((c) => c.id === chain.id);

  if (!supported) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
        <AlertTriangle className="w-3 h-3" />
        Rede não suportada
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 text-accent-400 text-xs font-medium border border-accent-500/20">
      <div className="w-2 h-2 rounded-full bg-accent-400" />
      {supported.icon} {supported.name}
    </div>
  );
}

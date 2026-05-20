"use client";

import { useWallet } from "@/lib/web3/hooks";
import { shortenAddress } from "@/lib/utils/format";
import { Wallet, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";

export function WalletConnect() {
  const { address, isConnected, balance, connect, disconnect } = useWallet();
  const [open, setOpen] = useState(false);

  if (isConnected && address) {
    return (
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="btn-secondary text-sm px-4 py-2"
        >
          <div className="w-2 h-2 rounded-full bg-accent-400" />
          <span className="font-mono">{shortenAddress(address)}</span>
          <span className="text-surface-400">
            {balance ? `${Number(balance.formatted).toFixed(2)} ${balance.symbol}` : ""}
          </span>
          <ChevronDown className="w-4 h-4" />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <div className="absolute right-0 mt-2 w-64 z-20 card p-4 space-y-3">
              <div className="text-sm text-surface-400">
                <span className="block">Conectado a</span>
                <span className="font-mono text-surface-100 break-all">{address}</span>
              </div>
              <hr className="border-surface-700" />
              <button
                onClick={() => { disconnect(); setOpen(false); }}
                className="w-full btn-ghost text-red-400 hover:text-red-300 justify-start"
              >
                <LogOut className="w-4 h-4" />
                Desconectar
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <button onClick={() => connect()} className="btn-primary text-sm">
      <Wallet className="w-4 h-4" />
      Conectar Carteira
    </button>
  );
}

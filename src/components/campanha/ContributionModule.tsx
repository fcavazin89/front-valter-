"use client";

import { useState } from "react";
import { useWallet } from "@/lib/web3/hooks";
import type { RewardTier, TransactionState } from "@/types";
import { Wallet, ArrowRight, Info, Shield } from "lucide-react";
import { TransactionModal } from "@/components/web3/TransactionModal";

interface Props {
  tiers: RewardTier[];
  selectedTier: string | null;
}

export function ContributionModule({ tiers, selectedTier }: Props) {
  const { isConnected } = useWallet();
  const [amount, setAmount] = useState("");
  const [token, setToken] = useState("USDC");
  const [txState, setTxState] = useState<TransactionState>({ status: "idle" });

  const selectedTierData = tiers.find((t) => t.id === selectedTier);
  const minAmount = selectedTierData ? Number(selectedTierData.minContribution) / 1e18 : 0;

  const handleContribute = async () => {
    setTxState({ status: "signing" });
    await new Promise((r) => setTimeout(r, 2000));
    setTxState({ status: "confirming" });
    await new Promise((r) => setTimeout(r, 3000));
    setTxState({
      status: "success",
      hash: "0x" + "a".repeat(64),
    });
  };

  return (
    <>
      <div className="card space-y-5">
        <h3 className="font-semibold text-surface-50">Apoiar Campanha</h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-surface-400 mb-1.5 block">Token</label>
            <div className="flex gap-2">
              {["USDC", "DAI", "ETH"].map((t) => (
                <button
                  key={t}
                  onClick={() => setToken(t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    token === t
                      ? "bg-primary-500/20 text-primary-400 border border-primary-500/30"
                      : "bg-surface-800 text-surface-400 border border-surface-700 hover:border-surface-600"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-surface-400 mb-1.5 block">Valor</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min={minAmount || 0}
              className="input-field text-lg font-mono"
            />
            {minAmount > 0 && (
              <p className="text-xs text-surface-500 mt-1">
                Mínimo: {minAmount} {token}
                {selectedTierData && ` (Tier: ${selectedTierData.name})`}
              </p>
            )}
          </div>
        </div>

        {amount && Number(amount) > 0 && (
          <div className="p-4 rounded-xl bg-surface-800/50 border border-surface-700 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-surface-400">Valor do aporte</span>
              <span className="text-surface-50 font-medium">{amount} {token}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-surface-400">Taxa do protocolo (5%)</span>
              <span className="text-surface-400">{(Number(amount) * 0.05).toFixed(2)} {token}</span>
            </div>
            <hr className="border-surface-700" />
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-surface-300">Total</span>
              <span className="text-accent-400">{(Number(amount) * 0.95).toFixed(2)} {token}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-surface-500 mt-2">
              <Shield className="w-3 h-3" />
              Fundos ficam em escrow até aprovação DAO
            </div>
          </div>
        )}

        <button
          onClick={handleContribute}
          disabled={!isConnected || !amount || Number(amount) <= 0}
          className="btn-primary w-full"
        >
          {isConnected ? (
            <>
              Apoiar com {amount || "..."} {token}
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <Wallet className="w-4 h-4" />
              Conectar Carteira para Apoiar
            </>
          )}
        </button>

        {!isConnected && (
          <div className="flex items-start gap-2 text-xs text-surface-500">
            <Info className="w-3 h-3 mt-0.5 shrink-0" />
            Conecte sua carteira para fazer um aporte. Seus fundos ficam protegidos em contrato escrow.
          </div>
        )}
      </div>

      <TransactionModal state={txState} onClose={() => setTxState({ status: "idle" })} />
    </>
  );
}

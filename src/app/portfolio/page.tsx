"use client";

import { useWallet } from "@/lib/web3/hooks";
import { shortenAddress } from "@/lib/utils/format";
import { Wallet, Image, Coins, RefreshCw, ExternalLink, Flame, Lock, Gift } from "lucide-react";
import Link from "next/link";

const MOCK_NFTS = [
  { id: "n1", campaign: "Plataforma DeFi Educação", tier: "Apoiador", image: "", status: "active" as const },
  { id: "n2", campaign: "Mercado de Arte NFT", tier: "Colecionador", image: "", status: "active" as const },
  { id: "n3", campaign: "Jogo Web3 RPG", tier: "Aventureiro", image: "", status: "active" as const },
];

export default function PortfolioPage() {
  const { address, isConnected, balance } = useWallet();

  if (!isConnected) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center space-y-4">
        <Wallet className="w-16 h-16 text-surface-600 mx-auto" />
        <h2 className="text-2xl font-bold text-surface-400">Conecte sua Carteira</h2>
        <p className="text-surface-500">Conecte para visualizar seu portfólio e ativos</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-surface-50">Portfólio</h1>
        <p className="text-surface-400 text-sm mt-1">Seus ativos, NFTs e recompensas</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Wallet className="w-3.5 h-3.5 text-primary-400" />
            Saldo ETH
          </div>
          <p className="text-2xl font-bold text-surface-50">
            {balance ? `${Number(balance.formatted).toFixed(4)} ${balance.symbol}` : "0 ETH"}
          </p>
        </div>
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Coins className="w-3.5 h-3.5 text-primary-400" />
            Saldo $AGT
          </div>
          <p className="text-2xl font-bold text-surface-50">5,420 $AGT</p>
          <p className="text-xs text-surface-500">≈ $1,084.00 USD</p>
        </div>
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Gift className="w-3.5 h-3.5 text-primary-400" />
            NFTs
          </div>
          <p className="text-2xl font-bold text-surface-50">{MOCK_NFTS.length}</p>
          <p className="text-xs text-surface-500">{MOCK_NFTS.filter((n) => n.status === "active").length} ativos</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-surface-50 mb-4">Painel $AGT</h2>
        <div className="card space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-surface-800/50 border border-surface-700">
              <p className="text-sm text-surface-400">Disponível</p>
              <p className="text-lg font-bold text-surface-50 mt-1">2,000 $AGT</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-800/50 border border-surface-700">
              <p className="text-sm text-surface-400">Vesting</p>
              <p className="text-lg font-bold text-yellow-400 mt-1">1,920 $AGT</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-800/50 border border-surface-700">
              <p className="text-sm text-surface-400">Staked</p>
              <p className="text-lg font-bold text-accent-400 mt-1">1,500 $AGT</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <Lock className="w-3 h-3" />
            Multiplicador de voto: 1.5x (staked)
          </div>
          <div className="flex gap-2">
            <button className="btn-primary text-sm flex-1">
              <RefreshCw className="w-4 h-4" /> Stake $AGT
            </button>
            <button className="btn-secondary text-sm flex-1">
              <ExternalLink className="w-4 h-4" /> Bridge
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-surface-50 mb-4">Meus NFTs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_NFTS.map((nft) => (
            <div key={nft.id} className="card group glass-hover space-y-3">
              <div className="h-40 rounded-xl bg-gradient-to-br from-primary-900/50 to-surface-900 flex items-center justify-center">
                <Image className="w-12 h-12 text-surface-600" />
              </div>
              <div>
                <h3 className="font-medium text-surface-50 group-hover:text-primary-400 transition-colors">
                  {nft.campaign}
                </h3>
                <p className="text-sm text-surface-400">Tier: {nft.tier}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-700">
                <span className="badge-green">Ativo</span>
                <button className="btn-ghost text-xs text-red-400 hover:text-red-300">
                  <Flame className="w-3 h-3" /> Queimar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-surface-50 mb-4">Histórico de Transações</h2>
        <div className="card space-y-3">
          {[
            { type: "Aporte", campaign: "DeFi Educação", amount: "100 USDC", date: "há 5 dias" },
            { type: "Mint NFT", campaign: "DeFi Educação", amount: "Receipt #42", date: "há 5 dias" },
            { type: "Voto", campaign: "Proposta #1", amount: "500 $AGT", date: "há 2 dias" },
            { type: "Stake", campaign: "$AGT", amount: "500 $AGT", date: "há 1 dia" },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
              <div>
                <p className="text-sm text-surface-200">{tx.type}</p>
                <p className="text-xs text-surface-500">{tx.campaign} • {tx.date}</p>
              </div>
              <span className="text-sm font-medium text-surface-50">{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

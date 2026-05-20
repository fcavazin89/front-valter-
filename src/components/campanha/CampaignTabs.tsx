"use client";

import { useState } from "react";
import { Users, FileText, Shield } from "lucide-react";

const TABS = [
  { id: "supporters", label: "Histórico de Apoiadores", icon: Users },
  { id: "escrow", label: "Prova de Fundos (Escrow)", icon: Shield },
  { id: "docs", label: "Documentação Técnica", icon: FileText },
];

export function CampaignTabs() {
  const [active, setActive] = useState("supporters");

  return (
    <div className="card">
      <div className="flex border-b border-surface-700 mb-6">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                isActive
                  ? "border-primary-500 text-primary-400"
                  : "border-transparent text-surface-400 hover:text-surface-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {active === "supporters" && (
        <div className="space-y-3">
          <p className="text-sm text-surface-400">Últimos apoiadores desta campanha</p>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-800 flex items-center justify-center text-xs text-surface-400">
                  {i}
                </div>
                <div>
                  <p className="text-sm text-surface-200 font-mono">0x{i.toString(16).padStart(4, "0")}...abcd</p>
                  <p className="text-xs text-surface-500">há {i * 3} horas</p>
                </div>
              </div>
              <span className="text-sm font-medium text-accent-400">{i * 100} USDC</span>
            </div>
          ))}
        </div>
      )}

      {active === "escrow" && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-accent-500/5 border border-accent-500/10">
            <Shield className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-accent-300">Contrato Escrow Verificado</p>
              <p className="text-xs text-surface-400 mt-1">
                Os fundos desta campanha estão protegidos por um contrato inteligente com proteção ReentrancyGuard.
                Os recursos só são liberados mediante aprovação da DAO.
              </p>
            </div>
          </div>
          <div className="text-sm text-surface-400">
            <p>Endereço do Escrow: <span className="font-mono text-surface-200">0x0000...0000</span></p>
            <p className="mt-1">Saldo Bloqueado: <span className="font-mono text-accent-400">125.000 USDC</span></p>
          </div>
        </div>
      )}

      {active === "docs" && (
        <div className="space-y-3">
          <p className="text-sm text-surface-400">Documentação técnica e contratos verificados</p>
          <a href="#" className="block p-3 rounded-xl bg-surface-800/50 border border-surface-700 hover:border-primary-500/30 transition-colors">
            <p className="text-sm font-medium text-surface-200">Contrato da Campanha</p>
            <p className="text-xs text-surface-500 mt-1">Verificado no Etherscan • Solidity 0.8.20</p>
          </a>
          <a href="#" className="block p-3 rounded-xl bg-surface-800/50 border border-surface-700 hover:border-primary-500/30 transition-colors">
            <p className="text-sm font-medium text-surface-200">NFT Receipt (ERC-1155)</p>
            <p className="text-xs text-surface-500 mt-1">Contrato de receipt NFT com metadata on-chain</p>
          </a>
        </div>
      )}
    </div>
  );
}

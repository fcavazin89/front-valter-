"use client";

import { useWallet, useProposals } from "@/lib/web3/hooks";
import { formatCurrency, statusLabel, statusColor, timeRemaining, percentage } from "@/lib/utils/format";
import { Vote, CheckCircle, XCircle, MinusCircle, Wallet, Clock, Users, Plus } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function GovernancaPage() {
  const { isConnected } = useWallet();
  const { data: proposals, isLoading } = useProposals();
  const [selectedProposal, setSelectedProposal] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-50">Governança DAO</h1>
          <p className="text-surface-400 text-sm mt-1">Vote e participe das decisões do protocolo</p>
        </div>
        {isConnected && (
          <button className="btn-primary">
            <Plus className="w-4 h-4" /> Criar Proposta
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Vote className="w-3.5 h-3.5 text-primary-400" />
            Propostas Ativas
          </div>
          <p className="text-2xl font-bold text-surface-50">
            {proposals?.filter((p) => p.status === "active").length ?? 0}
          </p>
        </div>
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Users className="w-3.5 h-3.5 text-primary-400" />
            Participação Média
          </div>
          <p className="text-2xl font-bold text-surface-50">72%</p>
        </div>
        <div className="card space-y-2">
          <div className="flex items-center gap-2 text-surface-400 text-xs">
            <Wallet className="w-3.5 h-3.5 text-primary-400" />
            Seu Poder de Voto
          </div>
          <p className="text-2xl font-bold text-surface-50">
            {isConnected ? "1,500 $AGT" : "—"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-surface-50">Propostas</h2>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card space-y-3">
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          proposals?.map((proposal) => {
            const totalVotes = proposal.forVotes + proposal.againstVotes + proposal.abstainVotes;
            const forPct = totalVotes > 0n ? percentage(proposal.forVotes, totalVotes) : 0;
            const againstPct = totalVotes > 0n ? percentage(proposal.againstVotes, totalVotes) : 0;
            const abstainPct = totalVotes > 0n ? percentage(proposal.abstainVotes, totalVotes) : 0;
            const isSelected = selectedProposal === proposal.id;

            return (
              <div
                key={proposal.id}
                className={`card cursor-pointer transition-all ${
                  isSelected ? "border-primary-500/50" : "glass-hover"
                }`}
                onClick={() => setSelectedProposal(isSelected ? null : proposal.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      proposal.type === "withdrawal" ? "bg-blue-500/10" :
                      proposal.type === "upgrade" ? "bg-purple-500/10" : "bg-accent-500/10"
                    }`}>
                      {proposal.type === "withdrawal" ? <Wallet className="w-5 h-5 text-blue-400" /> :
                       proposal.type === "upgrade" ? <Vote className="w-5 h-5 text-purple-400" /> :
                       <CheckCircle className="w-5 h-5 text-accent-400" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-surface-50">{proposal.title}</h3>
                      <p className="text-sm text-surface-400 mt-1">{proposal.description}</p>
                    </div>
                  </div>
                  <span className={statusColor(proposal.status)}>{statusLabel(proposal.status)}</span>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-surface-700 space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-surface-400">Quórum</span>
                        <span className="text-surface-200">{percentage(proposal.forVotes + proposal.againstVotes + proposal.abstainVotes, proposal.quorum).toFixed(1)}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden flex">
                        <div className="h-full bg-accent-500" style={{ width: `${forPct}%` }} />
                        <div className="h-full bg-red-500" style={{ width: `${againstPct}%` }} />
                        <div className="h-full bg-surface-500" style={{ width: `${abstainPct}%` }} />
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-accent-400">{forPct.toFixed(1)}% Sim</span>
                        <span className="text-red-400">{againstPct.toFixed(1)}% Não</span>
                        <span className="text-surface-400">{abstainPct.toFixed(1)}% Abstenção</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-surface-500">
                      <Clock className="w-4 h-4" />
                      {timeRemaining(proposal.deadline)}
                    </div>

                    {proposal.status === "active" && isConnected && (
                      <div className="flex gap-2">
                        <button className="btn-primary text-sm flex-1">
                          <CheckCircle className="w-4 h-4" /> Votar Sim
                        </button>
                        <button className="btn-secondary text-sm flex-1 border-red-500/30 hover:border-red-500/50 text-red-400">
                          <XCircle className="w-4 h-4" /> Votar Não
                        </button>
                        <button className="btn-secondary text-sm flex-1">
                          <MinusCircle className="w-4 h-4" /> Abster
                        </button>
                      </div>
                    )}

                    {!isConnected && (
                      <p className="text-sm text-surface-400 text-center">Conecte sua carteira para votar</p>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

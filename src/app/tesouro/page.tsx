"use client";

import { useTreasuryData } from "@/lib/web3/hooks";
import { formatCurrency } from "@/lib/utils/format";
import { DollarSign, Download, ExternalLink, TrendingUp, TrendingDown, Shield } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function TesouroPage() {
  const { data: treasury, isLoading } = useTreasuryData();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-50">Tesouro Comunitário</h1>
          <p className="text-surface-400 text-sm mt-1">Transparência total dos fundos do protocolo</p>
        </div>
        <button className="btn-secondary">
          <Download className="w-4 h-4" /> Exportar Dados
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "USDC", value: treasury ? `${formatCurrency(treasury.totalUsdc, 6)} USDC` : "..." },
          { label: "DAI", value: treasury ? `${formatCurrency(treasury.totalDai)} DAI` : "..." },
          { label: "ETH", value: treasury ? `${formatCurrency(treasury.totalEth)} ETH` : "..." },
          { label: "$AGT", value: treasury ? `${formatCurrency(treasury.totalAgt)} $AGT` : "..." },
        ].map((asset) => (
          <div key={asset.label} className="card space-y-2">
            <div className="flex items-center gap-2 text-surface-400 text-xs">
              <DollarSign className="w-3.5 h-3.5 text-primary-400" />
              {asset.label}
            </div>
            <p className="text-lg font-bold text-surface-50">{asset.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold text-surface-50 mb-6">Fluxo do Tesouro (Últimos 5 Meses)</h3>
        {isLoading ? (
          <div className="skeleton h-64 w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={treasury?.feeHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#64748b" }} />
              <YAxis stroke="#64748b" tick={{ fill: "#64748b" }} />
              <Tooltip
                contentStyle={{
                  background: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                  color: "#f8fafc",
                }}
              />
              <Legend />
              <Bar dataKey="income" name="Entradas" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outcome" name="Saídas" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
        <div className="flex items-center gap-4 mt-4 text-sm text-surface-400">
          <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-accent-400" /> Entradas: 5% taxas + 40% expirações</span>
          <span className="flex items-center gap-1"><TrendingDown className="w-3 h-3 text-red-400" /> Saídas: auditorias, grants, emergências</span>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-surface-50 mb-4">Alocações Aprovadas</h3>
        <div className="card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-700 text-surface-400 text-left">
                <th className="pb-3 font-medium">Destino</th>
                <th className="pb-3 font-medium">Valor</th>
                <th className="pb-3 font-medium">Hash</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {treasury?.allocations.map((alloc) => (
                <tr key={alloc.id} className="border-b border-surface-800 last:border-0">
                  <td className="py-3 text-surface-200">{alloc.destination}</td>
                  <td className="py-3 text-surface-200 font-mono">{alloc.value}</td>
                  <td className="py-3">
                    <a href="#" className="font-mono text-primary-400 hover:text-primary-300 inline-flex items-center gap-1">
                      {alloc.hash} <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3">
                    <span className={alloc.status === "executada" ? "badge-green" : "badge-yellow"}>
                      {alloc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card flex items-start gap-4">
        <Shield className="w-6 h-6 text-primary-400 shrink-0 mt-1" />
        <div>
          <h4 className="font-semibold text-surface-50">Contratos Verificados</h4>
          <div className="mt-2 space-y-1 text-sm">
            <p><span className="text-surface-400">Escrow:</span> <span className="font-mono text-surface-200">0x0000...0000</span></p>
            <p><span className="text-surface-400">Treasury:</span> <span className="font-mono text-surface-200">0x0000...0000</span></p>
            <p><span className="text-surface-400">Oráculo:</span> <span className="font-mono text-surface-200">0x0000...0000</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

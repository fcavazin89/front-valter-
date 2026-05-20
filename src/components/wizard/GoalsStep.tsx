"use client";

import { useState } from "react";

interface Data {
  softCap: string;
  hardCap: string;
  deadline: string;
  network: string;
}

interface Props {
  data: Data;
  onChange: (data: Data) => void;
}

export function GoalsStep({ data, onChange }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (key: keyof Data, value: string) => {
    const updated = { ...data, [key]: value };
    onChange(updated);

    const newErrors: Record<string, string> = {};
    const soft = Number(updated.softCap);
    const hard = Number(updated.hardCap);

    if (updated.softCap && updated.hardCap && soft >= hard) {
      newErrors.hardCap = "Hard Cap deve ser maior que Soft Cap";
    }
    if (updated.deadline) {
      const deadlineDate = new Date(updated.deadline);
      const minDate = new Date();
      minDate.setDate(minDate.getDate() + 1);
      if (deadlineDate < minDate) {
        newErrors.deadline = "O prazo deve ser de pelo menos 1 dia no futuro";
      }
    }
    setErrors(newErrors);
  };

  const today = new Date();
  const minDate = new Date(today.setDate(today.getDate() + 1)).toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-surface-50 mb-1">Metas & Prazos</h3>
        <p className="text-sm text-surface-400">Defina os limites financeiros e cronograma da campanha</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1.5">Soft Cap (USD)</label>
          <input
            type="number"
            value={data.softCap}
            onChange={(e) => update("softCap", e.target.value)}
            placeholder="50000"
            className="input-field font-mono"
            min={1000}
          />
          <p className="text-xs text-surface-500 mt-1">Mínimo necessário para liberação dos fundos</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1.5">Hard Cap (USD)</label>
          <input
            type="number"
            value={data.hardCap}
            onChange={(e) => update("hardCap", e.target.value)}
            placeholder="200000"
            className="input-field font-mono"
            min={1000}
          />
          <p className="text-xs text-surface-500 mt-1">Valor máximo da captação</p>
          {errors.hardCap && <p className="text-xs text-red-400 mt-1">{errors.hardCap}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1.5">Prazo Final</label>
          <input
            type="date"
            value={data.deadline}
            onChange={(e) => update("deadline", e.target.value)}
            min={minDate}
            className="input-field"
          />
          {errors.deadline && <p className="text-xs text-red-400 mt-1">{errors.deadline}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1.5">Rede</label>
          <select
            value={data.network}
            onChange={(e) => update("network", e.target.value)}
            className="input-field"
          >
            <option value="">Selecione a rede</option>
            <option value="polygon">Polygon (recomendado - baixo custo)</option>
            <option value="base">Base</option>
            <option value="ethereum">Ethereum</option>
          </select>
          <p className="text-xs text-surface-500 mt-1">Polygon recomendado para taxas mais baixas</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-surface-800/50 border border-surface-700">
        <p className="text-sm font-medium text-surface-200">Simulador de Oráculo</p>
        <p className="text-xs text-surface-400 mt-1">Cotação projetada USD/BRL no momento do deploy</p>
        <p className="text-sm font-mono text-accent-400 mt-2">1 USD ≈ 5.05 BRL</p>
      </div>
    </div>
  );
}

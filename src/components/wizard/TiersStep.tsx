"use client";

import { Plus, Trash2, GripVertical } from "lucide-react";

interface Tier {
  name: string;
  description: string;
  minContribution: string;
  stock: string;
}

interface Props {
  tiers: Tier[];
  onChange: (tiers: Tier[]) => void;
}

export function TiersStep({ tiers, onChange }: Props) {
  const addTier = () => {
    onChange([...tiers, { name: "", description: "", minContribution: "", stock: "" }]);
  };

  const removeTier = (index: number) => {
    onChange(tiers.filter((_, i) => i !== index));
  };

  const updateTier = (index: number, key: keyof Tier, value: string) => {
    const updated = tiers.map((tier, i) =>
      i === index ? { ...tier, [key]: value } : tier
    );
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-surface-50 mb-1">Tiers & Recompensas</h3>
          <p className="text-sm text-surface-400">Defina os níveis de contribuição e recompensas</p>
        </div>
        <button onClick={addTier} className="btn-secondary text-sm">
          <Plus className="w-4 h-4" /> Adicionar Tier
        </button>
      </div>

      {tiers.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-surface-700 rounded-xl">
          <p className="text-surface-400">Nenhum tier criado ainda</p>
          <p className="text-sm text-surface-500 mt-1">Adicione pelo menos um tier de recompensa</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tiers.map((tier, index) => (
            <div key={index} className="card border border-surface-700 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVertical className="w-4 h-4 text-surface-500 cursor-move" />
                  <span className="text-sm font-medium text-surface-300">Tier {index + 1}</span>
                </div>
                <button onClick={() => removeTier(index)} className="btn-ghost text-red-400 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Nome do Tier</label>
                  <input
                    type="text"
                    value={tier.name}
                    onChange={(e) => updateTier(index, "name", e.target.value)}
                    placeholder="Ex: Apoiador"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-400 mb-1">Contribuição Mínima (USD)</label>
                  <input
                    type="number"
                    value={tier.minContribution}
                    onChange={(e) => updateTier(index, "minContribution", e.target.value)}
                    placeholder="10"
                    className="input-field font-mono"
                    min={1}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-surface-400 mb-1">Descrição</label>
                <textarea
                  value={tier.description}
                  onChange={(e) => updateTier(index, "description", e.target.value)}
                  placeholder="Descreva as recompensas deste tier..."
                  className="input-field min-h-[60px] resize-y"
                />
              </div>

              <div>
                <label className="block text-sm text-surface-400 mb-1">Estoque</label>
                <input
                  type="number"
                  value={tier.stock}
                  onChange={(e) => updateTier(index, "stock", e.target.value)}
                  placeholder="100"
                  className="input-field"
                  min={1}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle, Fuel, FileText, AlertTriangle, ExternalLink } from "lucide-react";

interface WizardData {
  title: string;
  description: string;
  category: string;
  softCap: string;
  hardCap: string;
  deadline: string;
  network: string;
  tiers: Array<{ name: string; description: string; minContribution: string; stock: string }>;
}

interface Props {
  data: WizardData;
}

const CATEGORY_LABELS: Record<string, string> = {
  tecnologia: "Tecnologia",
  arte: "Arte",
  musica: "Música",
  jogos: "Jogos",
  educacao: "Educação",
  social: "Social",
  outro: "Outro",
};

export function ReviewStep({ data }: Props) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-surface-50 mb-1">Revisão & Deploy</h3>
        <p className="text-sm text-surface-400">Revise todos os dados antes de implantar o contrato</p>
      </div>

      <div className="card space-y-4">
        <h4 className="font-medium text-surface-200">Dados Básicos</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-surface-400">Título:</span>
            <p className="text-surface-50 font-medium">{data.title || "—"}</p>
          </div>
          <div>
            <span className="text-surface-400">Categoria:</span>
            <p className="text-surface-50 font-medium">{CATEGORY_LABELS[data.category] || "—"}</p>
          </div>
        </div>
        <div>
          <span className="text-sm text-surface-400">Descrição:</span>
          <p className="text-sm text-surface-300 mt-0.5">{data.description || "—"}</p>
        </div>
      </div>

      <div className="card space-y-4">
        <h4 className="font-medium text-surface-200">Metas & Prazos</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-surface-400">Soft Cap:</span>
            <p className="text-surface-50 font-mono font-medium">${Number(data.softCap).toLocaleString()}</p>
          </div>
          <div>
            <span className="text-surface-400">Hard Cap:</span>
            <p className="text-surface-50 font-mono font-medium">${Number(data.hardCap).toLocaleString()}</p>
          </div>
          <div>
            <span className="text-surface-400">Prazo:</span>
            <p className="text-surface-50 font-medium">{data.deadline || "—"}</p>
          </div>
          <div>
            <span className="text-surface-400">Rede:</span>
            <p className="text-surface-50 font-medium capitalize">{data.network || "—"}</p>
          </div>
        </div>
      </div>

      <div className="card space-y-4">
        <h4 className="font-medium text-surface-200">Tiers ({data.tiers.length})</h4>
        {data.tiers.length === 0 ? (
          <p className="text-sm text-surface-500">Nenhum tier definido</p>
        ) : (
          <div className="space-y-3">
            {data.tiers.map((tier, i) => (
              <div key={i} className="flex items-start justify-between p-3 rounded-xl bg-surface-800/50 border border-surface-700">
                <div>
                  <p className="font-medium text-surface-50">{tier.name || `Tier ${i + 1}`}</p>
                  <p className="text-sm text-surface-400">{tier.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-primary-400 font-medium">${tier.minContribution}</p>
                  <p className="text-xs text-surface-500">{tier.stock} disponíveis</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card space-y-4">
        <h4 className="font-medium text-surface-200">Gas Estimado</h4>
        <div className="flex items-center gap-3">
          <Fuel className="w-5 h-5 text-yellow-400" />
          <div>
            <p className="text-sm text-surface-50">~0.005 ETH (~$12.50 USD)</p>
            <p className="text-xs text-surface-500">Estimativa na rede Polygon</p>
          </div>
        </div>
      </div>

      <div className="card space-y-4 border-accent-500/30">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-surface-50">Termos e Conformidade</h4>
            <p className="text-sm text-surface-400 mt-1">
              Ao criar esta campanha, você declara que as informações são verdadeiras e que o projeto não é fraudulento.
              A campanha está sujeita à aprovação da DAO e auditoria de contratos.
            </p>
          </div>
        </div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-surface-600 bg-surface-800 text-primary-500 focus:ring-primary-500"
          />
          <span className="text-sm text-surface-300">
            Eu li e concordo com os termos de uso e confirmo que esta campanha está em conformidade com as diretrizes do protocolo
          </span>
        </label>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20">
        <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
        <p className="text-sm text-yellow-200">
          Após o deploy, o contrato não poderá ser modificado. Revise cuidadosamente todos os dados.
        </p>
      </div>

      <button disabled={!agreed} className="btn-primary w-full text-lg py-4">
        <ExternalLink className="w-5 h-5" />
        Implantar Contrato
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useWallet } from "@/lib/web3/hooks";
import { WizardStepper } from "@/components/wizard/WizardStepper";
import { BasicDataStep } from "@/components/wizard/BasicDataStep";
import { GoalsStep } from "@/components/wizard/GoalsStep";
import { TiersStep } from "@/components/wizard/TiersStep";
import { ReviewStep } from "@/components/wizard/ReviewStep";
import { Wallet, ArrowLeft, ArrowRight, Check } from "lucide-react";

const STEPS = ["Dados Básicos", "Metas & Prazos", "Tiers & Recompensas", "Revisão & Deploy"];

interface Tier {
  name: string;
  description: string;
  minContribution: string;
  stock: string;
}

const INITIAL_TIER: Tier = {
  name: "Apoiador",
  description: "Acesso ao dashboard + NFT exclusivo",
  minContribution: "10",
  stock: "500",
};

export default function WizardPage() {
  const { isConnected } = useWallet();
  const [currentStep, setCurrentStep] = useState(0);

  const [basicData, setBasicData] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [goals, setGoals] = useState({
    softCap: "",
    hardCap: "",
    deadline: "",
    network: "polygon",
  });

  const [tiers, setTiers] = useState<Tier[]>([INITIAL_TIER]);

  if (!isConnected) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <Wallet className="w-16 h-16 text-surface-600 mx-auto" />
        <h2 className="text-2xl font-bold text-surface-400">Conecte sua Carteira</h2>
        <p className="text-surface-500">Conecte sua carteira para criar uma nova campanha</p>
      </div>
    );
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return basicData.title.length > 0 && basicData.description.length > 0 && basicData.category.length > 0;
      case 1:
        return Number(goals.softCap) >= 1000 && Number(goals.hardCap) > Number(goals.softCap) && goals.deadline.length > 0;
      case 2:
        return tiers.length > 0 && tiers.every((t) => t.name && Number(t.minContribution) > 0 && Number(t.stock) > 0);
      default:
        return true;
    }
  };

  const next = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-surface-50">Criar Campanha</h1>
        <p className="text-surface-400 text-sm mt-1">Fluxo guiado para criar sua campanha com segurança</p>
      </div>

      <WizardStepper steps={STEPS} currentStep={currentStep} />

      <div className="min-h-[400px]">
        {currentStep === 0 && <BasicDataStep data={basicData} onChange={setBasicData} />}
        {currentStep === 1 && <GoalsStep data={goals} onChange={setGoals} />}
        {currentStep === 2 && <TiersStep tiers={tiers} onChange={setTiers} />}
        {currentStep === 3 && (
          <ReviewStep
            data={{ ...basicData, ...goals, tiers }}
          />
        )}
      </div>

      {currentStep < 3 && (
        <div className="flex items-center justify-between pt-6 border-t border-surface-700">
          <button
            onClick={prev}
            disabled={currentStep === 0}
            className="btn-secondary"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </button>
          <button
            onClick={next}
            disabled={!canProceed()}
            className="btn-primary"
          >
            {currentStep === STEPS.length - 2 ? "Revisar" : "Próximo"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

interface Props {
  steps: string[];
  currentStep: number;
}

export function WizardStepper({ steps, currentStep }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {steps.map((step, i) => {
        const isCompleted = i < currentStep;
        const isCurrent = i === currentStep;

        return (
          <div key={step} className="flex items-center gap-2">
            <div className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${isCurrent ? "bg-primary-500/20 text-primary-400 border border-primary-500/30" : ""}
              ${isCompleted ? "bg-accent-500/10 text-accent-400 border border-accent-500/20" : ""}
              ${!isCurrent && !isCompleted ? "bg-surface-900 text-surface-500 border border-surface-700" : ""}
            `}>
              <span className={`
                w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${isCurrent ? "bg-primary-500 text-white" : ""}
                ${isCompleted ? "bg-accent-500 text-white" : ""}
                ${!isCurrent && !isCompleted ? "bg-surface-700 text-surface-400" : ""}
              `}>
                {isCompleted ? "✓" : i + 1}
              </span>
              {step}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 h-0.5 ${i < currentStep ? "bg-accent-500" : "bg-surface-700"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

import React from "react";

type Props = {
  currentStep: number; // 1-based
  progress?: number; // 0-100 optional for active processing
};

const steps = [
  "Knowledge Base",
  "Upload Answers",
  "Review & Confirm",
  "AI Evaluation",
  "Results",
];

const WorkflowProgress: React.FC<Props> = ({ currentStep, progress = 0 }) => {
  return (
    <div className="bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-6">
          {steps.map((label, idx) => {
            const step = idx + 1;
            const completed = step < currentStep;
            const active = step === currentStep;
            return (
              <React.Fragment key={label}>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full text-sm font-bold shadow-lg ${completed ? "bg-green-500 text-white" : active ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white animate-pulse" : "bg-white/10 text-gray-400"}`}
                  >
                    {completed ? "✓" : step}
                  </div>
                  <div className="hidden sm:block text-xs sm:text-sm font-bold text-white/90 w-36">
                    {label}
                  </div>
                </div>
                {step < steps.length && (
                  // Keep connector spacing on desktop, but hide on mobile so all numbers fit
                  <div
                    className="hidden sm:block flex-1 mx-4 h-3"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkflowProgress;

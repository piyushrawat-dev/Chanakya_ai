import React from "react";
import { Check } from "lucide-react";

type Props = {
  currentStep: number; // 1-based
};

const steps = [
  "Knowledge Base",
  "Upload Answers",
  "Review & Confirm",
  "AI Evaluation",
  "Results",
];

const WorkflowProgress: React.FC<Props> = ({ currentStep }) => {
  return (
    <div className="border-b-2 border-dashed border-[#2d2d2d]/40 bg-white/60">
      <nav
        aria-label="Workflow progress"
        className="max-w-4xl mx-auto px-2 sm:px-6 py-4"
      >
        <p className="sr-only">
          Step {currentStep} of {steps.length}: {steps[currentStep - 1]}
        </p>
        <ol className="stepper-sketch">
          {steps.map((label, idx) => {
            const step = idx + 1;
            const state =
              step < currentStep
                ? "done"
                : step === currentStep
                  ? "current"
                  : "upcoming";
            return (
              <li
                key={label}
                data-state={state}
                aria-current={state === "current" ? "step" : undefined}
              >
                <span className="step-dot">
                  {state === "done" ? (
                    <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    step
                  )}
                </span>
                <span className="step-label">
                  {label}
                  <span className="sr-only">
                    {state === "done"
                      ? " (completed)"
                      : state === "current"
                        ? " (current)"
                        : " (upcoming)"}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

export default WorkflowProgress;

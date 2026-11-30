import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import WorkflowFooter from "./WorkflowFooter";
import { useWorkflowContext } from "../context/WorkflowContext";
import {
  ArrowRight,
  Zap,
  Database,
  Brain,
  CheckCircle,
  BarChart3,
  FileText,
  Loader2,
} from "lucide-react";

const evaluationSteps = [
  {
    title: "Loading your syllabus",
    description: "Indexing the syllabus and reference materials",
    icon: Database,
  },
  {
    title: "Reading handwriting (OCR)",
    description: "Converting handwritten answers to digital text",
    icon: FileText,
  },
  {
    title: "Matching answers to your syllabus",
    description: "Comparing each answer with the relevant syllabus topics",
    icon: Brain,
  },
  {
    title: "Scoring against marking scheme",
    description: "Awarding marks and writing question-level feedback",
    icon: Zap,
  },
  {
    title: "Compiling your report",
    description: "Building scores, analytics and the downloadable report",
    icon: BarChart3,
  },
];

const RADIUS = 45;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const Phase4AIEvaluation = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const { phase1SyllabusFile, phase2AnswerFiles } = useWorkflowContext();
  const sheetCount = Math.max(phase2AnswerFiles.length, 1);

  // Progress advances 1% every 140ms, about 14 seconds in total.
  useEffect(() => {
    if (progress >= 100) return;
    const timer = setTimeout(() => setProgress((p) => Math.min(p + 1, 100)), 140);
    return () => clearTimeout(timer);
  }, [progress]);

  const isComplete = progress >= 100;
  const currentStep = isComplete
    ? evaluationSteps.length
    : Math.min(
        Math.floor(progress / (100 / evaluationSteps.length)),
        evaluationSteps.length - 1,
      );
  const active = evaluationSteps[Math.min(currentStep, evaluationSteps.length - 1)];
  const ActiveIcon = active.icon;
  const currentSheet = isComplete
    ? sheetCount
    : Math.min(Math.floor((progress / 100) * sheetCount) + 1, sheetCount);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase3", label: "Back to Phase 3" }}
      />
      <WorkflowProgress currentStep={4} />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-center mb-8">
          <span className="sticky-tag mb-4">Phase 4 of 5</span>
          <h1 className="text-3xl sm:text-5xl mb-3">
            <span className="wavy-underline">AI Evaluation</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            {isComplete
              ? "All done. Your results are ready."
              : `Evaluating ${sheetCount} answer sheet${sheetCount !== 1 ? "s" : ""}${phase1SyllabusFile ? ` against ${phase1SyllabusFile.name}` : ""}.`}
          </p>
        </div>

        <div className="panel-sketch decoration-tape space-y-8">
          {/* Progress ring */}
          <div className="flex justify-center">
            <div
              className="relative w-36 h-36 sm:w-44 sm:h-44"
              role="progressbar"
              aria-label="Evaluation progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="#fff"
                  stroke="#2d2d2d"
                  strokeOpacity="0.2"
                  strokeWidth="7"
                  strokeDasharray="2 4"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="none"
                  stroke="#ff4d4d"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE * (1 - progress / 100)}
                  style={{ transition: "stroke-dashoffset 200ms linear" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-bold font-[Kalam]">
                  {progress}%
                </span>
                <span className="text-base">
                  {isComplete ? "Complete" : `Sheet ${currentSheet} of ${sheetCount}`}
                </span>
              </div>
            </div>
          </div>

          {/* Current step */}
          {!isComplete && (
            <div className="card-postit-flat" aria-live="polite">
              <div className="flex items-center gap-3 mb-1">
                <ActiveIcon className="h-7 w-7" aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl">{active.title}</h2>
              </div>
              <p className="text-lg">{active.description}</p>
              <p className="text-base mt-1 text-[#4a4a4a]">
                Sheet {currentSheet} of {sheetCount}
                {phase2AnswerFiles[currentSheet - 1]
                  ? `: ${phase2AnswerFiles[currentSheet - 1].name}`
                  : ""}
              </p>
            </div>
          )}

          {/* Steps */}
          <ol className="space-y-3">
            {evaluationSteps.map((step, index) => {
              const done = index < currentStep;
              const current = index === currentStep;
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  aria-current={current ? "step" : undefined}
                  className={`panel-sketch-flat flex items-center gap-3 ${
                    current ? "!bg-[#fff9c4]" : done ? "!bg-[#e4f5dc]" : "opacity-70"
                  }`}
                >
                  <span className="icon-circle !w-11 !h-11 shrink-0 !bg-white">
                    {done ? (
                      <CheckCircle className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg">{step.title}</h3>
                    <p className="text-base text-[#4a4a4a]">
                      {step.description}
                    </p>
                  </div>
                  {current && (
                    <span className="badge-sketch badge-warn shrink-0">
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Working
                    </span>
                  )}
                  {done && (
                    <span className="badge-sketch badge-ok shrink-0">Done</span>
                  )}
                  {!done && !current && (
                    <span className="badge-sketch shrink-0">Waiting</span>
                  )}
                </li>
              );
            })}
          </ol>

          {isComplete ? (
            <div className="notice-sketch notice-ok flex-col items-center text-center">
              <CheckCircle className="h-10 w-10" aria-hidden="true" />
              <h2 className="text-2xl">Evaluation complete!</h2>
              <p className="text-lg max-w-xl">
                All {sheetCount} answer sheet{sheetCount !== 1 ? "s" : ""} evaluated.
                Scores, feedback and class analytics are ready.
              </p>
              <button
                type="button"
                onClick={() => navigate("/workflow/phase5")}
                className="btn-sketch w-full sm:w-auto mt-2"
              >
                View results
                <ArrowRight className="h-5 w-5 ml-3" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <p className="text-center text-base" role="status">
              Please keep this page open. The results button appears when
              processing finishes.
            </p>
          )}
        </div>
      </main>

      <WorkflowFooter />
    </div>
  );
};

export default Phase4AIEvaluation;

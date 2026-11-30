import { useState } from "react";
import { useNavigate } from "react-router-dom";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import WorkflowFooter from "./WorkflowFooter";
import {
  CheckCircle,
  ArrowRight,
  AlertCircle,
  FileText,
  Link2,
  Settings,
} from "lucide-react";
import { useWorkflowContext } from "../context/WorkflowContext";

const strictnessLabels: Record<string, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  "very-strict": "Very Strict",
};

const formatFileSize = (bytes: number): string => {
  const kb = bytes / 1024;
  const mb = kb / 1024;
  return mb > 1 ? `${mb.toFixed(1)} MB` : `${kb.toFixed(1)} KB`;
};

type FileCardProps = { title: string; file: File | null };

const FileCard = ({ title, file }: FileCardProps) => (
  <div className="panel-sketch-flat">
    <h3 className="text-lg mb-2">{title}</h3>
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-lg font-bold break-words">
          {file ? file.name : "Not uploaded"}
        </p>
        <p className="text-base text-[#4a4a4a]">
          {file ? formatFileSize(file.size) : "Go back to Phase 1 to add it."}
        </p>
      </div>
      {file ? (
        <CheckCircle className="h-6 w-6 shrink-0" aria-label="Uploaded" />
      ) : (
        <AlertCircle className="h-6 w-6 shrink-0" aria-label="Missing" />
      )}
    </div>
  </div>
);

const Phase3ReviewConfirmation = () => {
  const navigate = useNavigate();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const {
    phase1SyllabusFile,
    phase1QuestionFile,
    phase1Strictness,
    phase1ReferenceLinks,
    phase2AnswerFiles,
  } = useWorkflowContext();

  const links = phase1ReferenceLinks
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const handleProceedToEvaluation = () => {
    if (isConfirmed) navigate("/workflow/phase4");
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase2", label: "Back to Phase 2" }}
      />
      <WorkflowProgress currentStep={3} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-center mb-8">
          <span className="sticky-tag mb-4">Phase 3 of 5</span>
          <h1 className="text-3xl sm:text-5xl mb-3">
            <span className="wavy-underline">Review & Confirm</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Check everything once more before the evaluation starts.
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <section className="panel-sketch" aria-labelledby="kb-heading">
            <h2
              id="kb-heading"
              className="text-xl sm:text-2xl mb-4 flex items-center gap-3"
            >
              <span className="icon-circle !w-11 !h-11">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              Knowledge base
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <FileCard title="Syllabus" file={phase1SyllabusFile} />
              <FileCard title="Question papers" file={phase1QuestionFile} />
            </div>
            {links.length > 0 && (
              <div className="panel-sketch-flat mt-4">
                <h3 className="text-lg mb-2">Reference links</h3>
                <ul className="space-y-1">
                  {links.map((link, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Link2
                        className="h-4 w-4 mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-base break-all">{link}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="panel-sketch" aria-labelledby="cfg-heading">
            <h2
              id="cfg-heading"
              className="text-xl sm:text-2xl mb-4 flex items-center gap-3"
            >
              <span className="icon-circle !w-11 !h-11">
                <Settings className="h-5 w-5" aria-hidden="true" />
              </span>
              Evaluation settings
            </h2>
            <div className="panel-sketch-flat flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg">Marking strictness</h3>
                <p className="text-base text-[#4a4a4a]">
                  Controls how rigorously answers are scored.
                </p>
              </div>
              <span className="badge-sketch badge-warn text-lg self-start">
                {strictnessLabels[phase1Strictness] || phase1Strictness}
              </span>
            </div>
          </section>

          <section className="panel-sketch" aria-labelledby="ans-heading">
            <h2
              id="ans-heading"
              className="text-xl sm:text-2xl mb-4 flex items-center gap-3"
            >
              <span className="icon-circle !w-11 !h-11">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              Answer sheets
              <span className="badge-sketch badge-info">
                {phase2AnswerFiles.length}
              </span>
            </h2>
            {phase2AnswerFiles.length > 0 ? (
              <ul className="space-y-3">
                {phase2AnswerFiles.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="panel-sketch-flat flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-lg font-bold break-words">
                        {file.name}
                      </p>
                      <p className="text-base text-[#4a4a4a]">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                    <CheckCircle
                      className="h-6 w-6 shrink-0"
                      aria-label="Ready"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="notice-sketch" role="alert">
                <AlertCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-lg">No answer sheets yet</p>
                  <p className="text-base">
                    Use "Back to Phase 2" at the top to upload them.
                  </p>
                </div>
              </div>
            )}
          </section>

          <section className="card-postit-flat">
            <div className="flex items-start gap-4">
              <input
                type="checkbox"
                id="confirmation"
                checked={isConfirmed}
                onChange={(e) => setIsConfirmed(e.target.checked)}
                className="mt-1.5 h-6 w-6 shrink-0 accent-[#ff4d4d] cursor-pointer"
              />
              <label htmlFor="confirmation" className="cursor-pointer">
                <span className="block text-xl font-bold font-[Kalam]">
                  I confirm the uploaded materials and settings are correct.
                </span>
                <span className="block text-base mt-1">
                  You can still go back and change any of these before the
                  evaluation starts.
                </span>
              </label>
            </div>
          </section>

          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleProceedToEvaluation}
              disabled={!isConfirmed}
              aria-describedby={!isConfirmed ? "launch-hint" : undefined}
              className="btn-sketch w-full sm:w-auto"
            >
              Start evaluation
              <ArrowRight className="h-5 w-5 ml-3" aria-hidden="true" />
            </button>
            {!isConfirmed && (
              <p id="launch-hint" className="text-base text-center">
                Tick the confirmation box to start.
              </p>
            )}
          </div>
        </div>
      </main>

      <WorkflowFooter />
    </div>
  );
};

export default Phase3ReviewConfirmation;

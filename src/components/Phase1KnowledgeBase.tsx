import { useNavigate } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import {
  ArrowLeft,
  Link2,
  CheckCircle,
  ArrowRight,
  FileText,
  X,
} from "lucide-react";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import WorkflowFooter from "./WorkflowFooter";
import FileDropzone from "./FileDropzone";
import { useWorkflowContext } from "../context/WorkflowContext";

const strictnessOptions = [
  { value: "easy", label: "Easy", description: "Lenient & encouraging" },
  { value: "medium", label: "Medium", description: "Balanced approach" },
  { value: "hard", label: "Hard", description: "Strict evaluation" },
  { value: "very-strict", label: "Very Strict", description: "Maximum rigor" },
];

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${(bytes / 1024).toFixed(1)} KB`;

type UploadedProps = {
  file: File;
  label: string;
  onRemove: () => void;
};

const UploadedFile = ({ file, label, onRemove }: UploadedProps) => (
  <div className="notice-sketch notice-ok mt-3 items-center" role="status">
    <CheckCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
    <div className="min-w-0 flex-1">
      <div className="font-bold break-all">{file.name}</div>
      <div className="text-base">
        {formatSize(file.size)} · {label}
      </div>
    </div>
    <button
      type="button"
      onClick={onRemove}
      className="p-2 rounded-full border-2 border-[#2d2d2d] bg-white hover:bg-[#ff4d4d] hover:text-white"
      aria-label={`Remove ${file.name}`}
    >
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
);

const Phase1KnowledgeBase = () => {
  const navigate = useNavigate();
  const {
    phase1SyllabusFile: syllabusFile,
    setPhase1SyllabusFile: setSyllabusFile,
    phase1QuestionFile: questionFile,
    setPhase1QuestionFile: setQuestionFile,
    phase1Strictness: strictness,
    setPhase1Strictness: setStrictness,
    phase1ReferenceLinks: referenceLinks,
    setPhase1ReferenceLinks: setReferenceLinks,
  } = useWorkflowContext();

  const isFormValid = !!syllabusFile && !!questionFile;

  const missing = [
    !syllabusFile && "a syllabus",
    !questionFile && "sample question papers",
  ].filter(Boolean);

  const handleProceed = () => {
    if (isFormValid) navigate("/workflow/phase2");
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <WorkflowHeader />
      <WorkflowProgress currentStep={1} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-center mb-8">
          <span className="sticky-tag mb-4">Phase 1 of 5</span>
          <h1 className="text-3xl sm:text-5xl mb-3">
            <span className="wavy-underline">Knowledge Base</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Upload the syllabus and sample papers so the AI knows your
            curriculum and marking standards.
          </p>
        </div>

        <div className="panel-sketch decoration-tack space-y-8">
          {/* Syllabus */}
          <section aria-labelledby="syllabus-label">
            <h2 id="syllabus-label" className="text-xl sm:text-2xl mb-3">
              1. Syllabus{" "}
              <span className="text-[#c0392b]" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </h2>
            <FileDropzone
              id="syllabus-upload"
              accept=".pdf,.docx,.doc"
              hint="PDF or DOCX, up to 10MB"
              filled={!!syllabusFile}
              describedBy="syllabus-label"
              onFiles={(files) => setSyllabusFile(files[0])}
            />
            {syllabusFile && (
              <UploadedFile
                file={syllabusFile}
                label="Syllabus attached"
                onRemove={() => setSyllabusFile(null)}
              />
            )}
          </section>

          {/* Question papers */}
          <section aria-labelledby="question-label">
            <h2 id="question-label" className="text-xl sm:text-2xl mb-3">
              2. Sample question papers{" "}
              <span className="text-[#c0392b]" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </h2>
            <FileDropzone
              id="question-upload"
              accept=".pdf,.docx,.doc"
              hint="PDF or DOCX, up to 10MB"
              filled={!!questionFile}
              describedBy="question-label"
              onFiles={(files) => setQuestionFile(files[0])}
            />
            {questionFile && (
              <UploadedFile
                file={questionFile}
                label="Question papers attached"
                onRemove={() => setQuestionFile(null)}
              />
            )}
          </section>

          {/* Reference links */}
          <section>
            <h2 className="text-xl sm:text-2xl mb-1">
              <label htmlFor="reference-links">
                3. Reference links{" "}
                <span className="text-base font-normal">(optional)</span>
              </label>
            </h2>
            <p id="reference-help" className="text-base mb-3 text-[#4a4a4a]">
              <Link2 className="inline h-4 w-4 mr-1" aria-hidden="true" />
              One URL per line. Extra context for the AI.
            </p>
            <textarea
              id="reference-links"
              value={referenceLinks}
              onChange={(e) => setReferenceLinks(e.target.value)}
              aria-describedby="reference-help"
              placeholder={"https://example.com/reference-material"}
              rows={4}
              className="input-sketch resize-y"
            />
          </section>

          {/* Strictness */}
          <fieldset>
            <legend className="text-xl sm:text-2xl font-bold font-[Kalam] mb-3">
              4. Evaluation strictness
            </legend>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4">
              {strictnessOptions.map((option) => (
                <label
                  key={option.value}
                  htmlFor={`strictness-${option.value}`}
                  className="option-sketch"
                  data-selected={strictness === option.value}
                >
                  <input
                    type="radio"
                    id={`strictness-${option.value}`}
                    name="strictness"
                    value={option.value}
                    checked={strictness === option.value}
                    onChange={(e) => setStrictness(e.target.value)}
                    className="sr-only"
                  />
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-xl font-bold font-[Kalam]">
                      {option.label}
                    </span>
                    {strictness === option.value && (
                      <CheckCircle className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="block text-base text-[#4a4a4a]">
                    {option.description}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Actions */}
          <div className="pt-6 border-t-[3px] border-dashed border-[#2d2d2d]/30 flex flex-col-reverse gap-4 md:flex-row md:justify-between md:items-center">
            <ConfirmDiscardLink
              to="/"
              className="btn-sketch-secondary w-full md:w-auto"
            >
              <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
              Back to home
            </ConfirmDiscardLink>

            <div className="flex flex-col items-stretch md:items-end gap-2">
              <button
                type="button"
                onClick={handleProceed}
                disabled={!isFormValid}
                aria-describedby={!isFormValid ? "proceed-hint" : undefined}
                className="btn-sketch w-full md:w-auto"
              >
                Continue to Phase 2
                <ArrowRight className="h-5 w-5 ml-3" aria-hidden="true" />
              </button>
              {!isFormValid && (
                <p
                  id="proceed-hint"
                  className="text-base text-center md:text-right"
                >
                  <FileText
                    className="inline h-4 w-4 mr-1"
                    aria-hidden="true"
                  />
                  Add {missing.join(" and ")} to continue.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <WorkflowFooter />
    </div>
  );
};

export default Phase1KnowledgeBase;

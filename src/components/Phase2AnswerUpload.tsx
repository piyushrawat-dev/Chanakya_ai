import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle, Eye, FileText, Inbox, X } from "lucide-react";
import { useWorkflowContext } from "../context/WorkflowContext";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import WorkflowFooter from "./WorkflowFooter";
import FileDropzone from "./FileDropzone";

const Phase2AnswerUpload = () => {
  const navigate = useNavigate();
  const { phase2AnswerFiles, setPhase2AnswerFiles } = useWorkflowContext();
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!previewFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(previewFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [previewFile]);

  const isPdf =
    !!previewFile &&
    (previewFile.type === "application/pdf" ||
      previewFile.name.toLowerCase().endsWith(".pdf"));
  const isImage = !!previewFile && previewFile.type.startsWith("image/");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const addFiles = (files: File[]) => {
    setPhase2AnswerFiles((prev) => [...prev, ...files]);
    setToast(`${files.length} file${files.length !== 1 ? "s" : ""} added`);
  };

  const removeFile = (index: number) => {
    const removed = phase2AnswerFiles[index];
    setPhase2AnswerFiles((prev) => prev.filter((_, i) => i !== index));
    if (removed && removed === previewFile) setPreviewFile(null);
  };

  const isFormValid = phase2AnswerFiles.length > 0;

  const handleStartEvaluation = () => {
    if (isFormValid) navigate("/workflow/phase3");
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase1", label: "Back to Phase 1" }}
      />
      <WorkflowProgress currentStep={2} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-center mb-8">
          <span className="sticky-tag mb-4">Phase 2 of 5</span>
          <h1 className="text-3xl sm:text-5xl mb-3">
            <span className="wavy-underline">Answer Sheets</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Add the student answer sheets you want evaluated. You can upload
            several at once.
          </p>
        </div>

        <div className="panel-sketch decoration-tack space-y-8">
          <section aria-labelledby="answers-label">
            <h2 id="answers-label" className="text-xl sm:text-2xl mb-3">
              Upload answer sheets{" "}
              <span className="text-[#c0392b]" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </h2>
            <FileDropzone
              id="answer-upload"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              hint="PDF, JPG or PNG, up to 10MB each. Batch upload supported."
              filled={isFormValid}
              describedBy="answers-label"
              onFiles={addFiles}
            />
          </section>

          <section aria-labelledby="files-label">
            <h2 id="files-label" className="text-xl sm:text-2xl mb-3">
              Uploaded sheets{" "}
              <span className="badge-sketch badge-info align-middle">
                {phase2AnswerFiles.length}
              </span>
            </h2>

            {phase2AnswerFiles.length === 0 ? (
              <div className="panel-sketch-flat text-center py-8 border-dashed">
                <Inbox className="h-10 w-10 mx-auto mb-2" aria-hidden="true" />
                <p className="text-lg">
                  Nothing here yet. Files you add will show up in this list.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {phase2AnswerFiles.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="panel-sketch-flat flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="icon-circle !w-11 !h-11 shrink-0">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-lg font-bold break-all">
                          {file.name}
                        </p>
                        <p className="text-base text-[#4a4a4a]">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 self-end sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewFile(file)}
                        className="btn-sketch-secondary btn-sm"
                        aria-label={`Preview ${file.name}`}
                      >
                        <Eye className="h-4 w-4 mr-2" aria-hidden="true" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="btn-sketch btn-sm"
                        aria-label={`Remove ${file.name}`}
                      >
                        <X className="h-4 w-4 mr-2" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {previewFile && (
            <section aria-labelledby="preview-label">
              <div className="panel-sketch space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <h2 id="preview-label" className="text-xl mb-1">
                      Preview
                    </h2>
                    <p className="text-lg break-all font-bold">
                      {previewFile.name}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {previewUrl && (
                      <a
                        href={previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sketch-secondary btn-sm"
                      >
                        Open in new tab
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setPreviewFile(null)}
                      className="btn-sketch-secondary btn-sm"
                    >
                      Close preview
                    </button>
                  </div>
                </div>

                {previewUrl && isPdf && (
                  <iframe
                    src={previewUrl}
                    title={`Preview of ${previewFile.name}`}
                    className="w-full h-[70vh] border-2 border-[var(--border-pencil)] bg-white"
                  />
                )}
                {previewUrl && isImage && (
                  <img
                    src={previewUrl}
                    alt={`Preview of ${previewFile.name}`}
                    className="max-w-full max-h-[70vh] mx-auto border-2 border-[var(--border-pencil)] bg-white"
                  />
                )}
                {!isPdf && !isImage && (
                  <p className="text-base">
                    This file type can't be shown inline. It will still be
                    evaluated.
                  </p>
                )}
              </div>
            </section>
          )}
          <div role="status" aria-live="polite" className="min-h-0">
            {toast && (
              <p className="badge-sketch badge-ok text-lg">{toast}</p>
            )}
          </div>
          {isFormValid && (
            <div className="notice-sketch notice-ok">
              <CheckCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
              <p className="text-lg">
                {phase2AnswerFiles.length} answer sheet
                {phase2AnswerFiles.length !== 1 ? "s" : ""} ready. You can
                review everything on the next step.
              </p>
            </div>
          )}

          <div className="pt-6 border-t-[3px] border-dashed border-[#2d2d2d]/30 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleStartEvaluation}
              disabled={!isFormValid}
              aria-describedby={!isFormValid ? "start-hint" : undefined}
              className="btn-sketch w-full sm:w-auto"
            >
              Continue to review
              <ArrowRight className="h-5 w-5 ml-3" aria-hidden="true" />
            </button>
            {!isFormValid && (
              <p id="start-hint" className="text-base text-center">
                Upload at least one answer sheet to continue.
              </p>
            )}
          </div>
        </div>
      </main>

      <WorkflowFooter />
    </div>
  );
};

export default Phase2AnswerUpload;

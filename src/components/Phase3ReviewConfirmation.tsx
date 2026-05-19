import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import {
  Brain,
  ArrowLeft,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  FileText,
  Link2,
  Settings,
  Zap,
  Eye,
} from "lucide-react";
import { useWorkflowContext } from "../context/WorkflowContext";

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

  // Format file size
  const formatFileSize = (bytes: number): string => {
    const kb = bytes / 1024;
    const mb = kb / 1024;
    return mb > 1 ? `${mb.toFixed(1)} MB` : `${kb.toFixed(1)} KB`;
  };

  // Get strictness label
  const getStrictnessLabel = (strictness: string): string => {
    const labels: { [key: string]: string } = {
      strict: "Strict",
      medium: "Medium",
      lenient: "Lenient",
    };
    return labels[strictness] || strictness;
  };

  const handleProceedToEvaluation = () => {
    if (isConfirmed) {
      navigate("/workflow/phase4");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase2", label: "Back to Phase 2" }}
      />
      <WorkflowProgress currentStep={3} />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 sm:p-8">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full border border-amber-400/30 mb-6">
              <Eye className="h-4 w-4 text-amber-400 mr-2" />
              <span className="text-amber-300 text-sm font-medium">
                Final Verification
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-4">
              Phase 3: Review & Confirmation
            </h1>
            <p className="text-base sm:text-xl text-gray-300 max-w-4xl mx-auto">
              Verify all inputs before launching AI-powered RAG evaluation.
              Review your knowledge base, answer sheets, and configuration
              settings.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {/* Knowledge Base Review */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-cyan-600/5 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-cyan-500/20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 flex items-center">
                <div className="bg-cyan-500/20 p-2 sm:p-3 rounded-xl mr-3 sm:mr-4">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                </div>
                📚 Knowledge Base Configuration
              </h2>
              <div className="grid gap-4 md:grid-cols-2 sm:gap-6">
                <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
                  <h3 className="text-base sm:text-lg font-bold text-cyan-300 mb-3">
                    Syllabus Document
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm sm:text-white sm:font-semibold text-white font-medium break-words">
                        {phase1SyllabusFile
                          ? phase1SyllabusFile.name
                          : "Not uploaded"}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm">
                        {phase1SyllabusFile
                          ? formatFileSize(phase1SyllabusFile.size)
                          : "—"}
                      </p>
                    </div>
                    {phase1SyllabusFile && (
                      <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-400 shrink-0" />
                    )}
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
                  <h3 className="text-base sm:text-lg font-bold text-cyan-300 mb-3">
                    Question Papers
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm sm:text-white sm:font-semibold text-white font-medium break-words">
                        {phase1QuestionFile
                          ? phase1QuestionFile.name
                          : "Not uploaded"}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm">
                        {phase1QuestionFile
                          ? formatFileSize(phase1QuestionFile.size)
                          : "—"}
                      </p>
                    </div>
                    {phase1QuestionFile && (
                      <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-400 shrink-0" />
                    )}
                  </div>
                </div>
              </div>
              {phase1ReferenceLinks && (
                <div className="mt-4 sm:mt-6 bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
                  <h3 className="text-base sm:text-lg font-bold text-cyan-300 mb-3">
                    Reference Materials
                  </h3>
                  <div className="space-y-2">
                    {phase1ReferenceLinks
                      .split("\n")
                      .filter((link) => link.trim())
                      .map((link, index) => (
                        <div key={index} className="flex items-start">
                          <Link2 className="h-4 w-4 text-cyan-400 mr-3 mt-1 shrink-0" />
                          <span className="text-gray-300 text-xs sm:text-sm break-all">
                            {link.trim()}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Evaluation Settings */}
            <div className="bg-gradient-to-r from-purple-500/10 to-purple-600/5 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-purple-500/20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 flex items-center">
                <div className="bg-purple-500/20 p-2 sm:p-3 rounded-xl mr-3 sm:mr-4">
                  <Settings className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
                </div>
                ⚙️ AI Evaluation Configuration
              </h2>
              <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-purple-300 mb-2">
                      Marking Strictness Level
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400">
                      Controls AI evaluation rigor and scoring criteria
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-full text-base sm:text-lg">
                      {getStrictnessLabel(phase1Strictness)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Answer Sheets Review */}
            <div className="bg-gradient-to-r from-green-500/10 to-green-600/5 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-green-500/20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 flex items-center">
                <div className="bg-green-500/20 p-2 sm:p-3 rounded-xl mr-3 sm:mr-4">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-green-400" />
                </div>
                📄 Student Answer Sheets ({phase2AnswerFiles.length})
              </h2>
              {phase2AnswerFiles.length > 0 ? (
                <div className="space-y-3">
                  {phase2AnswerFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div className="flex items-center min-w-0">
                        <div className="bg-green-500/20 p-2 sm:p-3 rounded-xl mr-3 sm:mr-4 shrink-0">
                          <FileText className="h-5 w-5 text-green-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-white sm:font-semibold text-white font-medium break-words">
                            {file.name}
                          </p>
                          <p className="text-gray-400 text-xs sm:text-sm">
                            {formatFileSize(file.size)} • Ready for OCR
                            processing
                          </p>
                        </div>
                      </div>
                      <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-400 shrink-0 self-start sm:self-auto" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-start p-4 bg-amber-500/10 border border-amber-400/30 rounded-xl">
                  <AlertCircle className="h-6 w-6 text-amber-400 mr-4 mt-1" />
                  <div>
                    <div className="text-amber-300 font-semibold mb-1">
                      No Answer Sheets Uploaded
                    </div>
                    <div className="text-amber-200 text-sm">
                      Please go back to Phase 2 to upload student answer sheets.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirmation Checkbox */}
            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-amber-400/20">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="confirmation"
                  checked={isConfirmed}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  className="mt-1 h-5 w-5 text-amber-500 bg-transparent border-2 border-amber-400 rounded focus:ring-amber-500 focus:ring-2"
                />
                <label
                  htmlFor="confirmation"
                  className="ml-4 text-base sm:text-lg text-white"
                >
                  <span className="font-bold">
                    I confirm that all uploaded materials and settings are
                    correct.
                  </span>
                  <p className="text-gray-300 text-xs sm:text-sm mt-2">
                    By checking this box, I authorize the AI system to begin
                    RAG-powered evaluation using the provided knowledge base and
                    configuration settings. The evaluation process will analyze
                    each answer sheet against the uploaded syllabus and
                    reference materials.
                  </p>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:items-center mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10">
            <button
              onClick={handleProceedToEvaluation}
              disabled={!isConfirmed}
              className={`group inline-flex items-center justify-center px-6 sm:px-12 py-4 rounded-2xl font-bold text-base sm:text-xl transition-all duration-300 w-full sm:w-auto ${
                isConfirmed
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-400 hover:to-orange-500 shadow-2xl hover:shadow-amber-500/30 transform hover:scale-105"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              🚀 Launch AI Evaluation
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {!isConfirmed && (
            <div className="mt-6 flex items-start p-6 bg-amber-500/10 border border-amber-400/30 rounded-2xl">
              <AlertCircle className="h-6 w-6 text-amber-400 mr-4 mt-1" />
              <div>
                <div className="text-amber-300 font-semibold mb-1">
                  Confirmation Required
                </div>
                <div className="text-amber-200 text-sm">
                  Please review all settings and check the confirmation box to
                  proceed with AI evaluation.
                </div>
              </div>
            </div>
          )}

          {isConfirmed && (
            <div className="mt-6 flex items-start p-6 bg-green-500/10 border border-green-400/30 rounded-2xl">
              <CheckCircle className="h-6 w-6 text-green-400 mr-4 mt-1" />
              <div>
                <div className="text-green-300 font-semibold mb-1">
                  Ready for AI Processing
                </div>
                <div className="text-green-200 text-sm">
                  All configurations verified. Click "Launch AI Evaluation" to
                  begin RAG-powered answer sheet processing.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Phase3ReviewConfirmation;

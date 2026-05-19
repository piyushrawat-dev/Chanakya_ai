import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import {
  Brain,
  ArrowLeft,
  Upload,
  FileText,
  Eye,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  X,
  Zap,
} from "lucide-react";
import { useWorkflowContext } from "../context/WorkflowContext";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";

const Phase2AnswerUpload = () => {
  const navigate = useNavigate();
  const { phase2AnswerFiles, setPhase2AnswerFiles } = useWorkflowContext();
  const [previewFile, setPreviewFile] = useState<File | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setPhase2AnswerFiles((prev) => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setPhase2AnswerFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePreview = (file: File) => {
    setPreviewFile(file);
  };

  const handleStartEvaluation = () => {
    if (phase2AnswerFiles.length > 0) {
      navigate("/workflow/phase3");
    }
  };

  const isFormValid = phase2AnswerFiles.length > 0;

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase1", label: "Back to Phase 1" }}
      />
      <WorkflowProgress currentStep={2} />

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="bg-gradient-to-br from-purple-900/30 via-purple-800/20 to-cyan-900/20 backdrop-blur-sm rounded-2xl border border-white/10 p-4 sm:p-8">
          <div className="text-center mb-7 sm:mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full border border-purple-400/30 mb-5 sm:mb-6 max-w-full">
              <Zap className="h-4 w-4 text-purple-400 mr-2" />
              <span className="text-purple-300 text-xs sm:text-sm font-medium text-center leading-tight">
                Intelligent Processing
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-3 sm:mb-4">
              Phase 2: Answer Sheet Upload
            </h1>
            <p className="text-sm sm:text-xl text-gray-300 max-w-3xl mx-auto px-1 sm:px-0 leading-relaxed">
              Upload student answer sheets for lightning-fast AI-powered
              evaluation with intelligent format recognition
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {/* Upload Area */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-white mb-4">
                Upload Answer Sheets *
              </label>
              <div className="border-2 border-dashed border-purple-400/30 rounded-2xl p-5 sm:p-12 hover:border-purple-400/60 transition-all duration-300 bg-gradient-to-br from-purple-500/5 to-cyan-600/5">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="answer-upload"
                />
                <label htmlFor="answer-upload" className="cursor-pointer">
                  <div className="text-center">
                    <div className="bg-purple-500/20 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-5 sm:mb-6">
                      <Upload className="h-7 w-7 sm:h-10 sm:w-10 text-purple-400" />
                    </div>
                    <div className="mt-4">
                      <p className="text-base sm:text-2xl text-white font-bold mb-2 sm:mb-3 leading-tight">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm sm:text-lg text-gray-400 leading-relaxed">
                        PDF, JPG, PNG up to 10MB each • Batch upload supported
                      </p>
                      <p className="text-xs sm:text-sm text-purple-300 mt-2 font-medium leading-relaxed">
                        ⚡ Intelligent format recognition • 🔍 Quality
                        optimization • 📊 Instant preview
                      </p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Uploaded Files List */}
            {phase2AnswerFiles.length > 0 && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                  📄 Uploaded Answer Sheets ({phase2AnswerFiles.length})
                </h3>
                <div className="space-y-3">
                  {phase2AnswerFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-4 p-4 sm:p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start sm:items-center">
                        <div className="bg-cyan-500/20 p-3 rounded-xl mr-3 sm:mr-4 shrink-0">
                          <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-sm sm:text-lg font-semibold text-white break-all">
                            {file.name}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-400 mt-1">
                            {(file.size / 1024 / 1024).toFixed(2)} MB • Ready
                            for processing
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 self-end sm:self-auto">
                        <button
                          onClick={() => handlePreview(file)}
                          className="p-3 text-cyan-400 hover:bg-cyan-500/20 rounded-xl transition-all duration-300"
                          title="Preview"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => removeFile(index)}
                          className="p-3 text-red-400 hover:bg-red-500/20 rounded-xl transition-all duration-300"
                          title="Remove"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* File Preview */}
            {previewFile && (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    📋 File Preview
                  </h3>
                  <button
                    onClick={() => setPreviewFile(null)}
                    className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-400/20 rounded-2xl p-5 sm:p-8 text-center">
                  <div className="bg-cyan-500/20 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-5 sm:mb-6">
                    <FileText className="h-7 w-7 sm:h-10 sm:w-10 text-cyan-400" />
                  </div>
                  <p className="text-sm sm:text-lg text-white font-semibold mb-2 break-all">
                    Preview:{" "}
                    <span className="text-cyan-400">{previewFile.name}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    🔄 Advanced preview will be available after AI processing
                    begins
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 md:flex-row md:justify-center">
            <button
              onClick={handleStartEvaluation}
              disabled={!isFormValid}
              className={`group inline-flex w-full items-center justify-center px-6 sm:px-12 py-4 rounded-2xl font-bold text-base sm:text-xl transition-all duration-300 md:w-auto ${
                isFormValid
                  ? "bg-gradient-to-r from-purple-500 to-cyan-600 text-white hover:from-purple-400 hover:to-cyan-500 shadow-2xl hover:shadow-purple-500/30 transform hover:scale-105"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              🚀 Start AI Evaluation
              <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {!isFormValid && (
            <div className="mt-6 flex items-start p-5 sm:p-6 bg-amber-500/10 border border-amber-400/30 rounded-2xl">
              <AlertCircle className="h-6 w-6 text-amber-400 mr-4 mt-1" />
              <div>
                <div className="text-amber-300 font-semibold mb-1">
                  Upload Required
                </div>
                <div className="text-amber-200 text-sm">
                  Please upload at least one answer sheet to begin the
                  AI-powered evaluation process.
                </div>
              </div>
            </div>
          )}

          {isFormValid && (
            <div className="mt-6 flex items-start p-5 sm:p-6 bg-green-500/10 border border-green-400/30 rounded-2xl">
              <CheckCircle className="h-6 w-6 text-green-400 mr-4 mt-1" />
              <div>
                <div className="text-green-300 font-semibold mb-1">
                  Ready for Processing
                </div>
                <div className="text-green-200 text-sm">
                  {phase2AnswerFiles.length} answer sheet
                  {phase2AnswerFiles.length !== 1 ? "s" : ""} uploaded and ready
                  for AI evaluation. Processing will begin immediately after
                  clicking "Start AI Evaluation".
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Phase2AnswerUpload;

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import {
  Brain,
  ArrowLeft,
  Upload,
  Link2,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Zap,
} from "lucide-react";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import { useWorkflowContext } from "../context/WorkflowContext";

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

  const handleFileUpload =
    (type: "syllabus" | "question") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        if (type === "syllabus") setSyllabusFile(file);
        else setQuestionFile(file);
      }
    };

  const handleProceed = () => {
    if (syllabusFile && questionFile) {
      navigate("/workflow/phase2");
    }
  };

  const isFormValid = syllabusFile && questionFile;

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <WorkflowHeader />
      <WorkflowProgress currentStep={1} />

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="bg-gradient-to-br from-purple-900/30 via-purple-800/20 to-cyan-900/20 backdrop-blur-sm rounded-2xl border border-white/10 p-4 sm:p-8">
          <div className="text-center mb-7 sm:mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-full border border-cyan-400/30 mb-5 sm:mb-6 max-w-full">
              <Zap className="h-4 w-4 text-cyan-400 mr-2" />
              <span className="text-cyan-300 text-xs sm:text-sm font-medium text-center leading-tight">
                AI Foundation Setup
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3 sm:mb-4">
              Phase 1: Knowledge Base
            </h1>
            <p className="text-sm sm:text-xl text-gray-300 max-w-3xl mx-auto px-1 sm:px-0 leading-relaxed">
              Create the intelligent foundation that enables our AI to
              understand your curriculum and evaluation standards
            </p>
          </div>

          <div className="space-y-5 sm:space-y-8">
            {/* Syllabus Upload */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-white mb-4">
                Upload Syllabus <span className="text-red-400">*</span>
              </label>
              <div className="border-2 border-dashed border-cyan-400/30 rounded-2xl p-4 sm:p-8 hover:border-cyan-400/60 transition-all duration-300 bg-gradient-to-br from-cyan-500/5 to-purple-600/5">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc"
                  onChange={handleFileUpload("syllabus")}
                  className="hidden"
                  id="syllabus-upload"
                />
                <label htmlFor="syllabus-upload" className="cursor-pointer">
                  <div className="text-center">
                    <div className="bg-cyan-500/20 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Upload className="h-7 w-7 sm:h-8 sm:w-8 text-cyan-400" />
                    </div>
                    <div className="mt-4">
                      <p className="text-sm sm:text-lg text-white font-semibold mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        PDF, DOCX up to 10MB • Intelligent content analysis
                      </p>
                    </div>
                  </div>
                </label>
              </div>
              {syllabusFile && (
                <div className="mt-4 flex items-start sm:items-center p-4 bg-green-500/10 border border-green-400/30 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                  <div>
                    <div className="text-white font-semibold break-all">
                      {syllabusFile.name}
                    </div>
                    <div className="text-green-300 text-sm">
                      Syllabus uploaded successfully
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Question Papers Upload */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-white mb-4">
                Upload Sample Question Papers{" "}
                <span className="text-red-400">*</span>
              </label>
              <div className="border-2 border-dashed border-purple-400/30 rounded-2xl p-4 sm:p-8 hover:border-purple-400/60 transition-all duration-300 bg-gradient-to-br from-purple-500/5 to-cyan-600/5">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc"
                  onChange={handleFileUpload("question")}
                  className="hidden"
                  id="question-upload"
                />
                <label htmlFor="question-upload" className="cursor-pointer">
                  <div className="text-center">
                    <div className="bg-purple-500/20 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Upload className="h-7 w-7 sm:h-8 sm:w-8 text-purple-400" />
                    </div>
                    <div className="mt-4">
                      <p className="text-sm sm:text-lg text-white font-semibold mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        PDF, DOCX up to 10MB • Pattern recognition enabled
                      </p>
                    </div>
                  </div>
                </label>
              </div>
              {questionFile && (
                <div className="mt-4 flex items-start sm:items-center p-4 bg-green-500/10 border border-green-400/30 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
                  <div>
                    <div className="text-white font-semibold break-all">
                      {questionFile.name}
                    </div>
                    <div className="text-green-300 text-sm">
                      Question papers uploaded successfully
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Reference Links */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-white mb-4">
                Reference Website Links (Optional)
              </label>
              <div className="relative bg-white/5 rounded-2xl border border-white/10">
                <Link2 className="absolute left-4 top-4 h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                <textarea
                  value={referenceLinks}
                  onChange={(e) => setReferenceLinks(e.target.value)}
                  placeholder="Enter website URLs for enhanced AI context (one per line)
Example: https://example.com/reference-material"
                  rows={4}
                  className="w-full pl-11 sm:pl-12 pr-4 py-4 bg-transparent text-sm sm:text-base text-white placeholder-gray-400 border-0 focus:ring-2 focus:ring-cyan-500/50 rounded-2xl resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Strictness Selection */}
            <div>
              <label className="block text-base sm:text-lg font-bold text-white mb-6">
                AI Evaluation Strictness Level
              </label>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    value: "easy",
                    label: "Easy",
                    description: "Lenient & encouraging",
                    color: "green",
                  },
                  {
                    value: "medium",
                    label: "Medium",
                    description: "Balanced approach",
                    color: "blue",
                  },
                  {
                    value: "hard",
                    label: "Hard",
                    description: "Strict evaluation",
                    color: "orange",
                  },
                  {
                    value: "very-strict",
                    label: "Very Strict",
                    description: "Maximum rigor",
                    color: "red",
                  },
                ].map((option) => (
                  <div key={option.value}>
                    <input
                      type="radio"
                      id={option.value}
                      name="strictness"
                      value={option.value}
                      checked={strictness === option.value}
                      onChange={(e) => setStrictness(e.target.value)}
                      className="hidden"
                    />
                    <label
                      htmlFor={option.value}
                      className={`block p-4 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                        strictness === option.value
                          ? `border-${option.color}-400 bg-${option.color}-500/10 shadow-lg transform scale-105`
                          : "border-white/20 bg-white/5 hover:border-white/30 hover:bg-white/10"
                      }`}
                    >
                      <div className="text-base sm:text-lg font-bold text-white mb-2">
                        {option.label}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {option.description}
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 md:flex-row md:justify-between md:items-center">
            <ConfirmDiscardLink
              to="/"
              className="hidden md:inline-flex items-center px-8 py-4 border-2 border-white/20 text-white rounded-2xl hover:bg-white/10 transition-all duration-300 font-semibold"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </ConfirmDiscardLink>

            <button
              onClick={handleProceed}
              disabled={!isFormValid}
              className={`group inline-flex w-full items-center justify-center px-6 sm:px-10 py-4 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 md:w-auto ${
                isFormValid
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500 shadow-2xl hover:shadow-cyan-500/30 transform hover:scale-105"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              Proceed to Phase 2
              <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Phase1KnowledgeBase;

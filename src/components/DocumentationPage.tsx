import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  FileText,
  BarChart3,
  Brain,
  CheckCircle,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import WorkflowFooter from "./WorkflowFooter";
import chanakyaLogo from "../assets/chanakya-logo.png";

type Phase = {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  items: { title: string; text: string }[];
};

const phases: Phase[] = [
  {
    title: "Phase 1: Knowledge Base Setup",
    subtitle: "Foundation for Intelligent Evaluation",
    icon: Upload,
    description:
      "Provide the AI system with the context it needs to evaluate answers accurately using syllabus, question papers, and reference materials.",
    items: [
      { title: "Syllabus & Question Papers", text: "PDF/DOCX format supported" },
      { title: "Reference Materials", text: "URLs and documents for context" },
      { title: "Vector Database Storage", text: "Knowledge base for RAG retrieval" },
      { title: "Precision Strictness Control", text: "4 levels: Easy to Very Strict" },
    ],
  },
  {
    title: "Phase 2: Answer Sheet Upload",
    subtitle: "Digital Collection & OCR Processing",
    icon: FileText,
    description:
      "Collect student answers in digital format with advanced OCR for handwritten text and intelligent preprocessing for AI evaluation.",
    items: [
      { title: "Advanced OCR Processing", text: "Handwritten text to digital conversion" },
      { title: "Text Preprocessing", text: "Clean & tokenize for AI processing" },
      { title: "Batch Processing", text: "Multiple formats: PDF, images, DOCX" },
      { title: "Quality Preview", text: "Review before processing" },
    ],
  },
  {
    title: "Phase 3: Review & Confirmation",
    subtitle: "Final Verification Before AI Processing",
    icon: CheckCircle,
    description:
      "Ensure all required inputs are correct before AI evaluation begins with comprehensive summary and confirmation options.",
    items: [
      { title: "Complete Summary Table", text: "All inputs and configurations" },
      { title: "Edit & Modify Options", text: "Go back to adjust any phase" },
      { title: "Validation Checks", text: "Ensure data completeness" },
      { title: "Proceed to AI Evaluation", text: "Launch RAG-based processing" },
    ],
  },
  {
    title: "Phase 4: AI Evaluation (RAG Implementation)",
    subtitle: "Advanced Retrieval-Augmented Generation",
    icon: Brain,
    description:
      "AI evaluation using RAG technology that retrieves relevant knowledge and generates accurate scores with detailed feedback.",
    items: [
      { title: "Knowledge Retrieval", text: "Fetch relevant syllabus context" },
      { title: "LLM Generation", text: "Compare answers with context" },
      { title: "Strictness Integration", text: "Apply examiner preferences" },
      { title: "Detailed Feedback", text: "Highlight correct & missing points" },
    ],
  },
  {
    title: "Phase 5: Results Compilation & Reporting",
    subtitle: "Comprehensive Analytics & Reports",
    icon: BarChart3,
    description:
      "Present results clearly with interactive dashboards, detailed reports, and actionable insights for both examiners and students.",
    items: [
      { title: "Interactive Dashboards", text: "Visual analytics and charts" },
      { title: "Multiple Export Formats", text: "CSV analytics & PDF reports" },
      { title: "Class Performance Overview", text: "Identify learning gaps" },
      { title: "Concept Analysis", text: "Frequently missed topics" },
    ],
  },
  {
    title: "Phase 6: Continuous Learning & Feedback Loop",
    subtitle: "Future-Ready AI Improvement",
    icon: TrendingUp,
    description:
      "A learning system that improves accuracy over time through examiner feedback and model fine-tuning.",
    items: [
      { title: "Examiner Review System", text: "Adjust AI scoring if needed" },
      { title: "Model Fine-tuning", text: "Learn from corrections" },
      { title: "Accuracy Improvement", text: "Better results over time" },
      { title: "Adaptive Learning", text: "Context-aware improvements" },
    ],
  },
];

const DocumentationPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <header className="nav-sketch">
        <nav
          aria-label="Documentation"
          className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 py-3 min-h-[5rem]"
        >
          <ConfirmDiscardLink
            to="/"
            className="nav-wavy-link flex flex-col items-end shrink-0"
            ariaLabel="Chanakya AI home"
          >
            <img
              src={chanakyaLogo}
              alt="Chanakya AI"
              className="h-10 sm:h-12 object-contain"
            />
            <span
              className="text-sm font-bold -mt-2 pr-2 hidden min-[360px]:block"
              style={{ color: "var(--accent-blue)" }}
            >
              Future of Education
            </span>
          </ConfirmDiscardLink>
          <ConfirmDiscardLink to="/" className="btn-sketch-secondary btn-sm">
            <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
            Back to home
          </ConfirmDiscardLink>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-10 sm:mb-12">
          <span className="sticky-tag mb-4">Complete guide</span>
          <h1 className="text-4xl sm:text-6xl mb-4">
            <span className="wavy-underline">Documentation</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            A walk through the 6-phase workflow behind Chanakya AI. You
            can run phases 1 to 5 right in your browser.
          </p>
        </div>

        <nav aria-label="Phases on this page" className="mb-10">
          <ul className="flex flex-wrap justify-center gap-2">
            {phases.map((phase, i) => (
              <li key={phase.title}>
                <a href={`#phase-${i + 1}`} className="badge-sketch hover:!bg-[#fff9c4]">
                  Phase {i + 1}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8 sm:space-y-10">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <section
                key={phase.title}
                id={`phase-${i + 1}`}
                aria-labelledby={`phase-${i + 1}-title`}
                className={`scroll-mt-6 ${i % 2 === 0 ? "panel-sketch" : "card-postit-flat !p-5 sm:!p-8"}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                  <span className="icon-circle shrink-0 !bg-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id={`phase-${i + 1}-title`} className="text-2xl sm:text-3xl">
                      {phase.title}
                    </h2>
                    <p
                      className="text-lg font-bold"
                      style={{ color: "var(--accent-blue)" }}
                    >
                      {phase.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-lg sm:text-xl mb-5">{phase.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {phase.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle
                        className="h-6 w-6 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-bold text-lg">{item.title}</div>
                        <div className="text-base text-[#4a4a4a]">{item.text}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section className="panel-sketch decoration-tack text-center" aria-labelledby="start-title">
            <span className="sticky-tag mb-4">Start your journey</span>
            <h2 id="start-title" className="text-2xl sm:text-4xl mb-3">
              Start your first evaluation
            </h2>
            <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-6">
              Move through five guided phases, from uploading files to a
              downloadable results report.
            </p>
            <Link to="/workflow/phase1" className="btn-sketch">
              Begin Phase 1
              <ArrowRight className="ml-3 h-5 w-5" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>

      <WorkflowFooter />
    </div>
  );
};

export default DocumentationPage;

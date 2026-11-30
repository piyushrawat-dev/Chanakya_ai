import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import WorkflowHeader from "./WorkflowHeader";
import WorkflowProgress from "./WorkflowProgress";
import WorkflowFooter from "./WorkflowFooter";
import PrintReport from "./PrintReport";
import {
  Download,
  RotateCcw,
  Home,
  TrendingUp,
  Users,
  Award,
  ChevronDown,
  ChevronUp,
  Printer,
  CheckCircle,
} from "lucide-react";
import { useWorkflowContext } from "../context/WorkflowContext";
import {
  buildCsv,
  buildResult,
  defaultSheetNames,
  downloadFile,
  evaluationId,
} from "../lib/evaluation";

const strictnessLabels: Record<string, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  "very-strict": "Very Strict",
};

const conceptNames = [
  "Data Structures Basics",
  "Sorting Algorithms",
  "Tree Operations",
  "Graph Algorithms",
];


const gradeBadge = (percentage: number) => {
  if (percentage >= 90) return "badge-ok";
  if (percentage >= 80) return "badge-info";
  if (percentage >= 70) return "badge-warn";
  return "badge-bad";
};

const Phase5Results = () => {
  const navigate = useNavigate();
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { phase1SyllabusFile, phase1Strictness, phase2AnswerFiles } =
    useWorkflowContext();

  const sheetNames = useMemo(
    () =>
      phase2AnswerFiles.length > 0
        ? phase2AnswerFiles.map((f) => f.name)
        : defaultSheetNames,
    [phase2AnswerFiles],
  );
  const results = useMemo(
    () => sheetNames.map((name, i) => buildResult(name, i)),
    [sheetNames],
  );
  const conceptsAnalysis = useMemo(
    () =>
      conceptNames.map((concept, qi) => {
        const total = results.reduce(
          (s, r) => s + r.answers[qi].marks / r.answers[qi].maxMarks,
          0,
        );
        return {
          concept,
          mastery: Math.round((total / results.length) * 100),
        };
      }),
    [results],
  );
  const syllabusName = phase1SyllabusFile?.name ?? "your syllabus";
  const evalId = useMemo(
    () => evaluationId(`${syllabusName}|${sheetNames.join("|")}`),
    [syllabusName, sheetNames],
  );
  const completedAt = useMemo(() => {
    const key = `chanakya-completed-${evalId}`;
    try {
      const stored = sessionStorage.getItem(key);
      if (stored) return new Date(stored);
      const now = new Date();
      sessionStorage.setItem(key, now.toISOString());
      return now;
    } catch {
      return new Date();
    }
  }, [evalId]);
  const completedLabel = completedAt.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const strictness = strictnessLabels[phase1Strictness] || phase1Strictness;

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(t);
  }, [notice]);

  const handleDownloadCsv = () => {
    downloadFile(
      `chanakya-results-${evalId}.csv`,
      buildCsv(results),
      "text/csv;charset=utf-8",
    );
    setNotice(`Download started: chanakya-results-${evalId}.csv`);
  };

  const handlePrint = () => {
    setNotice("Opening the print dialog. Choose Save as PDF as the destination.");
    setTimeout(() => window.print(), 100);
  };

  const toggleStudent = (id: string) =>
    setSelectedStudent((current) => (current === id ? null : id));

  const averageScore =
    results.reduce((sum, r) => sum + r.percentage, 0) / results.length;
  const topPerformer = results.reduce((prev, cur) =>
    prev.percentage > cur.percentage ? prev : cur,
  );
  const selected = results.find((r) => r.id === selectedStudent);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <WorkflowHeader
        backLink={{ to: "/workflow/phase4", label: "Back to Phase 4" }}
      />
      <WorkflowProgress currentStep={5} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <div className="text-center">
          <span className="sticky-tag mb-4">Phase 5 of 5</span>
          <h1 className="text-3xl sm:text-5xl mb-3">
            <span className="wavy-underline">Results & Analytics</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Evaluated {results.length} answer sheet
            {results.length !== 1 ? "s" : ""} against {syllabusName} at{" "}
            {strictness} strictness.
          </p>
          <p className="text-base mt-2 text-[#4a4a4a]">
            Evaluation ID <strong>{evalId}</strong> · Completed on {completedLabel}
          </p>
        </div>

        {/* Summary cards */}
        <section
          aria-label="Summary"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
        >
          {[
            {
              icon: Users,
              label: "Answer sheets",
              value: String(results.length),
              sub: "evaluated",
            },
            {
              icon: TrendingUp,
              label: "Average score",
              value: `${averageScore.toFixed(1)}%`,
              sub: "across the class",
            },
            {
              icon: Award,
              label: "Top performer",
              value: topPerformer.studentName,
              sub: `${topPerformer.percentage}%`,
            },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="panel-sketch-flat flex items-center gap-4 !shadow-none">
              <span className="icon-circle shrink-0">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-base text-[#4a4a4a]">{label}</p>
                <p className="text-2xl font-bold font-[Kalam] break-words leading-tight">
                  {value}
                </p>
                <p className="text-base">{sub}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <section className="panel-sketch" aria-labelledby="scores-heading">
            <h2 id="scores-heading" className="text-xl sm:text-2xl mb-1">
              Score by sheet
            </h2>
            <p className="text-base text-[#4a4a4a] mb-4">Percentage of total marks</p>
            <div
              className="flex items-end justify-around gap-3 h-56 px-2 border-b-[3px] border-[#2d2d2d] relative"
              role="img"
              aria-label={`Bar chart of scores: ${results
                .map((r) => `${r.studentName} ${r.percentage}%`)
                .join(", ")}`}
            >
              <div
                className="absolute left-0 right-0 top-0 border-t-2 border-dashed border-[#2d2d2d]/30"
                aria-hidden="true"
              />
              {results.map((r, i) => (
                <div
                  key={r.id}
                  className="flex flex-col items-center justify-end h-full w-1/4"
                  aria-hidden="true"
                >
                  <span className="font-bold font-[Kalam] mb-1">
                    {r.percentage}%
                  </span>
                  <div
                    className="w-full max-w-[64px] border-[3px] border-[#2d2d2d] border-b-0"
                    style={{
                      height: `${r.percentage * 0.85}%`,
                      background: i % 2 === 0 ? "var(--accent-blue)" : "var(--accent-red)",
                      borderRadius: "10px 6px 0 0",
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-around gap-3 mt-2 px-2" aria-hidden="true">
              {results.map((r) => (
                <span key={r.id} className="w-1/4 text-center text-base break-words leading-tight">
                  {r.studentName}
                </span>
              ))}
            </div>
          </section>

          <section className="panel-sketch" aria-labelledby="concept-heading">
            <h2 id="concept-heading" className="text-xl sm:text-2xl mb-1">
              Concept mastery
            </h2>
            <p className="text-base text-[#4a4a4a] mb-4">
              Class-wide understanding by topic
            </p>
            <ul className="space-y-4">
              {conceptsAnalysis.map((c) => (
                <li key={c.concept}>
                  <div className="flex justify-between gap-3 mb-1">
                    <span className="text-lg">{c.concept}</span>
                    <span className="font-bold font-[Kalam]">{c.mastery}%</span>
                  </div>
                  <div
                    className="progress-sketch"
                    role="progressbar"
                    aria-label={`${c.concept} mastery`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={c.mastery}
                  >
                    <span style={{ width: `${c.mastery}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Results table */}
        <section className="panel-sketch !p-0 overflow-hidden" aria-labelledby="table-heading">
          <div className="px-5 sm:px-8 py-5 border-b-[3px] border-[#2d2d2d]">
            <h2 id="table-heading" className="text-xl sm:text-2xl">
              Detailed results
            </h2>
            <p className="text-base text-[#4a4a4a]">
              Select a sheet to see question-level feedback.
            </p>
          </div>

          <div className="hidden sm:block overflow-x-auto">
            <table className="table-sketch">
              <thead>
                <tr>
                  <th scope="col">Student / sheet</th>
                  <th scope="col">Marks</th>
                  <th scope="col">Percentage</th>
                  <th scope="col">Grade</th>
                  <th scope="col">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.id}>
                    <th scope="row" className="!bg-transparent !border-b-2 !border-dashed !border-[#2d2d2d]/35 font-bold">
                      {r.studentName}
                    </th>
                    <td>
                      {r.totalMarks} / {r.maxMarks}
                    </td>
                    <td>{r.percentage}%</td>
                    <td>
                      <span className={`badge-sketch ${gradeBadge(r.percentage)}`}>
                        {r.grade}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => toggleStudent(r.id)}
                        aria-expanded={selectedStudent === r.id}
                        aria-controls="student-feedback"
                        className="btn-sketch-secondary btn-sm"
                      >
                        {selectedStudent === r.id ? "Hide details" : "View details"}
                        {selectedStudent === r.id ? (
                          <ChevronUp className="h-4 w-4 ml-2" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 ml-2" aria-hidden="true" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="sm:hidden p-4 space-y-4">
            {results.map((r) => (
              <li key={r.id} className="panel-sketch-flat">
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div>
                    <p className="text-xl font-bold font-[Kalam]">{r.studentName}</p>
                    <p className="text-base">
                      {r.totalMarks} / {r.maxMarks} · {r.percentage}%
                    </p>
                  </div>
                  <span className={`badge-sketch ${gradeBadge(r.percentage)}`}>
                    {r.grade}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStudent(r.id)}
                  aria-expanded={selectedStudent === r.id}
                  aria-controls="student-feedback"
                  className="btn-sketch-secondary btn-sm w-full"
                >
                  {selectedStudent === r.id ? "Hide details" : "View details"}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Detailed feedback */}
        <div id="student-feedback" aria-live="polite">
          {selected && (
            <section className="panel-sketch" aria-labelledby="feedback-heading">
              <h2 id="feedback-heading" className="text-xl sm:text-3xl mb-5">
                Feedback for{" "}
                <span className="wavy-underline">{selected.studentName}</span>
              </h2>
              <div className="space-y-5">
                {selected.answers.map((answer) => (
                  <article key={answer.question} className="panel-sketch-flat">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <h3 className="text-lg sm:text-xl">{answer.question}</h3>
                      <span className="badge-sketch badge-info self-start shrink-0">
                        {answer.marks}/{answer.maxMarks}
                      </span>
                    </div>
                    <p className="text-lg mb-4">{answer.feedback}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="notice-sketch notice-ok flex-col !gap-1">
                        <h4 className="text-lg">Strengths</h4>
                        <ul className="list-disc pl-5 text-base">
                          {answer.strengths.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="notice-sketch flex-col !gap-1">
                        <h4 className="text-lg">To improve</h4>
                        <ul className="list-disc pl-5 text-base">
                          {answer.improvements.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Actions */}
        <section className="panel-sketch no-print" aria-label="Next actions">
          <div role="status" aria-live="polite">
            {notice && (
              <div className="notice-sketch notice-ok mb-5">
                <CheckCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                <p className="text-lg">{notice}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-sketch w-full sm:w-auto"
            >
              <Printer className="h-5 w-5 mr-2" aria-hidden="true" />
              Download PDF report
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="btn-sketch-secondary w-full sm:w-auto"
            >
              <Download className="h-5 w-5 mr-2" aria-hidden="true" />
              Download CSV
            </button>
            <button
              type="button"
              onClick={() => navigate("/workflow/phase1")}
              className="btn-sketch-secondary w-full sm:w-auto"
            >
              <RotateCcw className="h-5 w-5 mr-2" aria-hidden="true" />
              Adjust & re-evaluate
            </button>
            <ConfirmDiscardLink
              to="/"
              className="btn-sketch-secondary w-full sm:w-auto"
            >
              <Home className="h-5 w-5 mr-2" aria-hidden="true" />
              New evaluation
            </ConfirmDiscardLink>
          </div>
        </section>
      </main>

      <PrintReport
        results={results}
        concepts={conceptNames}
        evalId={evalId}
        completedLabel={completedLabel}
        syllabusName={syllabusName}
        strictness={strictness}
        averageScore={averageScore}
      />

      <WorkflowFooter />
    </div>
  );
};

export default Phase5Results;

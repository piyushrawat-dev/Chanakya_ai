import { createPortal } from "react-dom";
import type { StudentResult } from "../lib/evaluation";

type Props = {
  results: StudentResult[];
  concepts: string[];
  evalId: string;
  completedLabel: string;
  syllabusName: string;
  strictness: string;
  averageScore: number;
};

const level = (pct: number) =>
  pct >= 85 ? "Strong" : pct >= 70 ? "Good" : pct >= 55 ? "Developing" : "Needs work";

const Bar = ({ pct }: { pct: number }) => (
  <div className="report-bar" role="presentation">
    <span style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
  </div>
);

/**
 * Printable report. It is rendered into document.body (outside #root) so the
 * print stylesheet can hide the app and show only this block.
 */
const PrintReport = ({
  results,
  concepts,
  evalId,
  completedLabel,
  syllabusName,
  strictness,
  averageScore,
}: Props) => {
  const best = results.reduce((a, b) => (a.percentage >= b.percentage ? a : b));
  const lowest = results.reduce((a, b) => (a.percentage <= b.percentage ? a : b));

  return createPortal(
    <div id="print-report" aria-hidden="true">
      {/* Overview page */}
      <section className="report-page">
        <header className="report-head">
          <h1>Chanakya AI · Evaluation report</h1>
          <p>
            Evaluation ID {evalId} · Completed on {completedLabel}
          </p>
        </header>

        <table className="report-table">
          <tbody>
            <tr>
              <th>Knowledge base</th>
              <td>{syllabusName}</td>
            </tr>
            <tr>
              <th>Strictness</th>
              <td>{strictness}</td>
            </tr>
            <tr>
              <th>Answer sheets</th>
              <td>{results.length}</td>
            </tr>
            <tr>
              <th>Class average</th>
              <td>{averageScore.toFixed(1)}%</td>
            </tr>
            <tr>
              <th>Highest</th>
              <td>
                {best.studentName} ({best.percentage}%)
              </td>
            </tr>
            <tr>
              <th>Lowest</th>
              <td>
                {lowest.studentName} ({lowest.percentage}%)
              </td>
            </tr>
          </tbody>
        </table>

        <h2>Summary of all sheets</h2>
        <table className="report-table report-grid">
          <thead>
            <tr>
              <th>Sheet</th>
              <th>Marks</th>
              <th>Percentage</th>
              <th>Grade</th>
              <th className="report-wide">Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>{r.studentName}</td>
                <td>
                  {r.totalMarks} / {r.maxMarks}
                </td>
                <td>{r.percentage}%</td>
                <td>{r.grade}</td>
                <td>
                  <Bar pct={r.percentage} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Class mastery by topic</h2>
        <table className="report-table report-grid">
          <tbody>
            {concepts.map((c, qi) => {
              const avg = Math.round(
                (results.reduce(
                  (s, r) => s + r.answers[qi].marks / r.answers[qi].maxMarks,
                  0,
                ) /
                  results.length) *
                  100,
              );
              return (
                <tr key={c}>
                  <td>{c}</td>
                  <td>{avg}%</td>
                  <td className="report-wide">
                    <Bar pct={avg} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* One analytics page per uploaded sheet */}
      {results.map((r, idx) => {
        const rank =
          [...results].sort((a, b) => b.percentage - a.percentage).findIndex((x) => x.id === r.id) + 1;
        const diff = Math.round((r.percentage - averageScore) * 10) / 10;
        return (
          <section key={r.id} className="report-page report-sheet">
            <header className="report-head">
              <h1>
                Sheet {idx + 1} of {results.length}: {r.studentName}
              </h1>
              <p>
                Evaluation ID {evalId} · {strictness} strictness
              </p>
            </header>

            <div className="report-stats">
              <div>
                <strong>
                  {r.totalMarks}/{r.maxMarks}
                </strong>
                <span>Total marks</span>
              </div>
              <div>
                <strong>{r.percentage}%</strong>
                <span>Percentage</span>
              </div>
              <div>
                <strong>{r.grade}</strong>
                <span>Grade</span>
              </div>
              <div>
                <strong>
                  {rank}/{results.length}
                </strong>
                <span>Rank in class</span>
              </div>
              <div>
                <strong>
                  {diff >= 0 ? "+" : ""}
                  {diff}%
                </strong>
                <span>vs class average</span>
              </div>
            </div>

            <h2>Topic analytics</h2>
            <table className="report-table report-grid">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Marks</th>
                  <th>Mastery</th>
                  <th>Level</th>
                  <th className="report-wide">Progress</th>
                </tr>
              </thead>
              <tbody>
                {r.answers.map((a, qi) => {
                  const pct = Math.round((a.marks / a.maxMarks) * 100);
                  return (
                    <tr key={a.question}>
                      <td>{concepts[qi] ?? a.question}</td>
                      <td>
                        {a.marks} / {a.maxMarks}
                      </td>
                      <td>{pct}%</td>
                      <td>{level(pct)}</td>
                      <td>
                        <Bar pct={pct} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <h2>Question-wise feedback</h2>
            {r.answers.map((a) => (
              <article key={a.question} className="report-answer">
                <h3>
                  {a.question}{" "}
                  <span>
                    ({a.marks}/{a.maxMarks})
                  </span>
                </h3>
                <p>{a.feedback}</p>
                <div className="report-cols">
                  <div>
                    <h4>Strengths</h4>
                    <ul>
                      {a.strengths.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>To improve</h4>
                    <ul>
                      {a.improvements.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </section>
        );
      })}
    </div>,
    document.body,
  );
};

export default PrintReport;

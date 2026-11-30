export type AnswerResult = {
  question: string;
  marks: number;
  maxMarks: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
};

export type StudentResult = {
  id: string;
  studentName: string;
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  answers: AnswerResult[];
};

const hash = (input: string): number => {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const questions = [
  { question: "Explain the concept of Data Structures", max: 20 },
  { question: "Describe sorting algorithms and their applications", max: 20 },
  { question: "Implement and explain Binary Search Tree operations", max: 25 },
  { question: "Graph algorithms and their real-world applications", max: 35 },
];

const tiers = [
  {
    min: 0.85,
    feedback: [
      "Excellent understanding of core concepts with clear examples and a well organised structure.",
      "Comprehensive answer with accurate terminology and strong supporting detail.",
    ],
    strengths: ["Clear definitions", "Good examples", "Proper structure"],
    improvements: ["Add a little more depth on edge cases"],
  },
  {
    min: 0.7,
    feedback: [
      "Good analytical approach, but a few key points are missing or only briefly covered.",
      "Solid answer with room for improvement in depth and worked examples.",
    ],
    strengths: ["Main ideas covered", "Proper terminology"],
    improvements: ["Add complexity analysis", "Include more examples"],
  },
  {
    min: 0,
    feedback: [
      "Basic concepts are present but the answer lacks depth and critical analysis.",
      "Partial answer. Several expected points from the syllabus are not addressed.",
    ],
    strengths: ["Relevant attempt", "Basic understanding shown"],
    improvements: [
      "Revisit the core syllabus topics",
      "Explain reasoning step by step",
      "Add practical examples",
    ],
  },
];

export const gradeFor = (pct: number): string => {
  if (pct >= 95) return "A+";
  if (pct >= 85) return "A";
  if (pct >= 75) return "B+";
  if (pct >= 65) return "B";
  if (pct >= 55) return "C";
  return "D";
};

export const labelFromFileName = (name: string): string =>
  name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || name;

export const buildResult = (name: string, index: number): StudentResult => {
  const h = hash(name);
  const base = 0.58 + ((h % 1000) / 1000) * 0.38;
  const answers: AnswerResult[] = questions.map((q, qi) => {
    const jitter = (((h >>> (qi * 4 + 3)) % 21) - 10) / 100;
    const ratio = Math.min(0.98, Math.max(0.35, base + jitter * 0.6));
    const marks = Math.round(q.max * ratio);
    const tier = tiers.find((t) => marks / q.max >= t.min) ?? tiers[2];
    return {
      question: q.question,
      marks,
      maxMarks: q.max,
      feedback: tier.feedback[(h + qi) % tier.feedback.length],
      strengths: tier.strengths,
      improvements: tier.improvements,
    };
  });
  const totalMarks = answers.reduce((s, a) => s + a.marks, 0);
  const maxMarks = answers.reduce((s, a) => s + a.maxMarks, 0);
  const percentage = Math.round((totalMarks / maxMarks) * 100);
  return {
    id: String(index + 1),
    studentName: labelFromFileName(name),
    totalMarks,
    maxMarks,
    percentage,
    grade: gradeFor(percentage),
    answers,
  };
};

export const defaultSheetNames = [
  "Answer Sheet 01.pdf",
  "Answer Sheet 02.pdf",
  "Answer Sheet 03.pdf",
];

export const evaluationId = (seed: string): string =>
  `EV-${hash(seed || "chanakya").toString(16).toUpperCase().padStart(8, "0")}`;

const csvCell = (value: string | number): string => {
  let s = String(value);
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export const buildCsv = (results: StudentResult[]): string => {
  const header = [
    "Student / Sheet",
    "Question",
    "Marks",
    "Max marks",
    "Total marks",
    "Total max",
    "Percentage",
    "Grade",
    "Feedback",
  ];
  const rows = results.flatMap((r) =>
    r.answers.map((a) => [
      r.studentName,
      a.question,
      a.marks,
      a.maxMarks,
      r.totalMarks,
      r.maxMarks,
      r.percentage,
      r.grade,
      a.feedback,
    ]),
  );
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
};

export const downloadFile = (filename: string, content: string, type: string) => {
  const blob = new Blob(["\ufeff" + content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

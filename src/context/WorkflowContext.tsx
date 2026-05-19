import React, { createContext, useContext, useState } from "react";

type WorkflowContextValue = {
  // Phase 1
  phase1SyllabusFile: File | null;
  setPhase1SyllabusFile: React.Dispatch<React.SetStateAction<File | null>>;
  phase1QuestionFile: File | null;
  setPhase1QuestionFile: React.Dispatch<React.SetStateAction<File | null>>;
  phase1Strictness: string;
  setPhase1Strictness: React.Dispatch<React.SetStateAction<string>>;
  phase1ReferenceLinks: string;
  setPhase1ReferenceLinks: React.Dispatch<React.SetStateAction<string>>;
  // Phase 2
  phase2AnswerFiles: File[];
  setPhase2AnswerFiles: React.Dispatch<React.SetStateAction<File[]>>;
  // Reset
  resetWorkflow: () => void;
};

const WorkflowContext = createContext<WorkflowContextValue | undefined>(
  undefined,
);

export const WorkflowProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [phase1SyllabusFile, setPhase1SyllabusFile] = useState<File | null>(
    null,
  );
  const [phase1QuestionFile, setPhase1QuestionFile] = useState<File | null>(
    null,
  );
  const [phase1Strictness, setPhase1Strictness] = useState("medium");
  const [phase1ReferenceLinks, setPhase1ReferenceLinks] = useState("");
  const [phase2AnswerFiles, setPhase2AnswerFiles] = useState<File[]>([]);

  const resetWorkflow = () => {
    setPhase1SyllabusFile(null);
    setPhase1QuestionFile(null);
    setPhase1Strictness("medium");
    setPhase1ReferenceLinks("");
    setPhase2AnswerFiles([]);
  };

  return (
    <WorkflowContext.Provider
      value={{
        phase1SyllabusFile,
        setPhase1SyllabusFile,
        phase1QuestionFile,
        setPhase1QuestionFile,
        phase1Strictness,
        setPhase1Strictness,
        phase1ReferenceLinks,
        setPhase1ReferenceLinks,
        phase2AnswerFiles,
        setPhase2AnswerFiles,
        resetWorkflow,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
};

export const useWorkflowContext = () => {
  const context = useContext(WorkflowContext);

  if (!context) {
    throw new Error(
      "useWorkflowContext must be used within a WorkflowProvider",
    );
  }

  return context;
};

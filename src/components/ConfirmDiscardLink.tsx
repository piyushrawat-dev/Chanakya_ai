import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWorkflowContext } from "../context/WorkflowContext";
import DiscardConfirmModal from "./DiscardConfirmModal";

type Props = {
  to: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};

const ConfirmDiscardLink: React.FC<Props> = ({ to, className, ariaLabel, children }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingTo, setPendingTo] = useState<string | null>(null);
  const {
    phase1SyllabusFile,
    phase1QuestionFile,
    phase2AnswerFiles,
    resetWorkflow,
  } = useWorkflowContext();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();

    const hasFiles =
      !!phase1SyllabusFile ||
      !!phase1QuestionFile ||
      phase2AnswerFiles.length > 0;

    if (to === "/") {
      if (hasFiles) {
        setPendingTo(to);
        setIsModalOpen(true);
        return;
      }
      // no files, just navigate
      resetWorkflow();
      navigate(to);
      return;
    }

    navigate(to);
  };

  const handleConfirmDiscard = () => {
    setIsModalOpen(false);
    resetWorkflow();
    navigate(pendingTo || "/");
    setPendingTo(null);
  };

  const handleCancelDiscard = () => {
    setIsModalOpen(false);
    setPendingTo(null);
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
      <a
        href={to}
        onClick={handleClick}
        className={className}
        aria-label={ariaLabel}
      >
        {children}
      </a>
      <DiscardConfirmModal
        isOpen={isModalOpen}
        onConfirm={handleConfirmDiscard}
        onCancel={handleCancelDiscard}
      />
    </>
  );
};

export default ConfirmDiscardLink;

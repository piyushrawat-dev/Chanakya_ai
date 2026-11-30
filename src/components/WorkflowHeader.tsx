import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import AuthNavControls from "./AuthNavControls";
import chanakyaLogo from "../assets/chanakya-logo.png";

type Props = {
  backLink?: {
    to: string;
    label: string;
  };
};

const WorkflowHeader: React.FC<Props> = ({ backLink }) => {
  return (
    <header className="nav-sketch">
      <nav
        aria-label="Workflow"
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

        <div className="flex items-center gap-3 min-w-0">
          {backLink && (
            <Link to={backLink.to} className="btn-sketch-secondary btn-sm">
              <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
              {backLink.label}
            </Link>
          )}
          <AuthNavControls />
        </div>
      </nav>
    </header>
  );
};

export default WorkflowHeader;



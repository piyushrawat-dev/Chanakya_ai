import React from "react";
import { Brain, ArrowLeft } from "lucide-react";
import ConfirmDiscardLink from "./ConfirmDiscardLink";
import { Link } from "react-router-dom";

type Props = {
  backLink?: {
    to: string;
    label: string;
  };
};

const WorkflowHeader: React.FC<Props> = ({ backLink }) => {
  return (
    <nav className="relative bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 md:h-20">
          <ConfirmDiscardLink to="/" className="flex items-center space-x-3">
            <div className="relative">
              <Brain className="h-10 w-10 text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Chanakya AI
              </span>
              <div className="text-xs text-cyan-300 font-medium">
                Future of Education
              </div>
            </div>
          </ConfirmDiscardLink>

          {backLink && (
            <Link
              to={backLink.to}
              className="absolute right-4 top-4 md:relative md:right-auto md:top-auto inline-flex items-center px-3 py-2 sm:px-4 sm:py-3 bg-white/5 hover:bg-white/10 text-xs sm:text-sm text-cyan-300 hover:text-cyan-200 rounded-lg transition-all duration-300 font-medium border border-white/10 hover:border-white/20"
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              {backLink.label}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default WorkflowHeader;

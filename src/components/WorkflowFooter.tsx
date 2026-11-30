import React from "react";
import { Link } from "react-router-dom";

const WorkflowFooter: React.FC = () => (
  <footer className="footer-sketch mt-12">
    <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
      <p className="text-base">
        © 2026 Chanakya AI. Revolutionizing Education Through AI.
      </p>
      <Link to="/documentation" className="text-lg">
        Read the documentation
      </Link>
    </div>
  </footer>
);

export default WorkflowFooter;

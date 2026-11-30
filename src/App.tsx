import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import DocumentationPage from "./components/DocumentationPage";
import Phase1KnowledgeBase from "./components/Phase1KnowledgeBase";
import Phase2AnswerUpload from "./components/Phase2AnswerUpload";
import Phase3ReviewConfirmation from "./components/Phase3ReviewConfirmation";
import Phase4AIEvaluation from "./components/Phase4AIEvaluation";
import Phase5Results from "./components/Phase5Results";
import { WorkflowProvider } from "./context/WorkflowContext";
import { AuthProvider } from "./context/AuthContext";
import AuthPage from "./components/AuthPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
    <WorkflowProvider>
      <Router>
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/workflow/phase1" element={<ProtectedRoute><Phase1KnowledgeBase /></ProtectedRoute>} />
            <Route path="/workflow/phase2" element={<ProtectedRoute><Phase2AnswerUpload /></ProtectedRoute>} />
            <Route
              path="/workflow/phase3"
              element={<ProtectedRoute><Phase3ReviewConfirmation /></ProtectedRoute>}
            />
            <Route path="/workflow/phase4" element={<ProtectedRoute><Phase4AIEvaluation /></ProtectedRoute>} />
            <Route path="/workflow/phase5" element={<ProtectedRoute><Phase5Results /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </WorkflowProvider>
    </AuthProvider>
  );
}

export default App;


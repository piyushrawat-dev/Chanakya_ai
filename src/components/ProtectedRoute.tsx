import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        role="status"
        aria-live="polite"
      >
        <div className="panel-sketch text-center">
          <p
            className="text-2xl font-bold"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            Sharpening pencils…
          </p>
          <p className="mt-1">Checking your session</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

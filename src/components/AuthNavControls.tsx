import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const displayName = (
  user: { email?: string; user_metadata?: Record<string, unknown> } | null,
) => {
  if (!user) return "";
  const name = user.user_metadata?.full_name;
  return typeof name === "string" && name.trim() ? name.trim() : user.email ?? "";
};

/** Sign in link, or user name + Sign out button. Sign out returns to "/". */
const AuthNavControls: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;

  if (!user) {
    return (
      <Link to="/auth" className={`btn-sketch-secondary btn-sm ${className}`}>
        Sign in
      </Link>
    );
  }

  return (
    <div className={`flex items-center gap-3 min-w-0 ${className}`}>
      <span
        className="hidden sm:inline truncate max-w-[10rem] text-lg"
        title={user.email}
      >
        {displayName(user)}
      </span>
      <button
        type="button"
        className="btn-sketch-secondary btn-sm"
        onClick={async () => {
          await signOut();
          navigate("/");
        }}
      >
        <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
        Sign out
      </button>
    </div>
  );
};

export default AuthNavControls;

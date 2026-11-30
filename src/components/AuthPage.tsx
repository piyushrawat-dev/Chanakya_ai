import React, { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AlertTriangle, CheckCircle, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isSupabaseConfigured } from "../lib/supabase";
import chanakyaLogo from "../assets/chanakya-logo.png";

type Mode = "signin" | "signup" | "forgot";
type Errors = { fullName?: string; email?: string; password?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_REDIRECT = "/workflow/phase1";

const friendlyError = (err: { message?: string; status?: number; code?: string }) => {
  const msg = (err.message ?? "").toLowerCase();
  const code = (err.code ?? "").toLowerCase();
  if (
    code === "invalid_credentials" ||
    msg.includes("invalid login credentials")
  )
    return "That email and password don't match. Please check them and try again.";
  if (code === "user_already_exists" || msg.includes("already registered"))
    return "An account with this email already exists. Try signing in instead.";
  if (code === "email_not_confirmed" || msg.includes("email not confirmed"))
    return "Please confirm your email first. Check your inbox for the confirmation link.";
  if (
    err.status === 429 ||
    code.includes("rate_limit") ||
    msg.includes("rate limit") ||
    msg.includes("too many")
  )
    return "Too many attempts. Please wait a minute and try again.";
  if (code === "weak_password" || msg.includes("password should be"))
    return "That password is too weak. Use at least 8 characters.";
  if (msg.includes("failed to fetch") || msg.includes("network") || err.status === 0)
    return "Can't reach the server. Check your internet connection and try again.";
  return "Something went wrong. Please try again.";
};

const copy: Record<Mode, { title: string; blurb: string; submit: string }> = {
  signin: {
    title: "Welcome back",
    blurb: "Sign in to continue your evaluation workflow.",
    submit: "Sign in",
  },
  signup: {
    title: "Create your account",
    blurb: "Start evaluating answer sheets in a few minutes.",
    submit: "Create account",
  },
  forgot: {
    title: "Reset your password",
    blurb: "Enter your email and we'll send you a reset link.",
    submit: "Send reset link",
  },
};

const AuthPage = () => {
  const { session, loading, signIn, signUp, resetPassword } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const from = (location.state as { from?: { pathname?: string; search?: string } } | null)
    ?.from;
  const redirectTo = from?.pathname
    ? `${from.pathname}${from.search ?? ""}`
    : DEFAULT_REDIRECT;

  const [mode, setMode] = useState<Mode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = `${copy[mode].submit} | Chanakya AI`;
  }, [mode]);

  if (!loading && session) {
    return <Navigate to={redirectTo} replace />;
  }

  const switchMode = (next: Mode) => {
    setMode(next);
    setErrors({});
    setFormError("");
    setSuccess("");
    setShowPassword(false);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (mode === "signup" && !fullName.trim()) next.fullName = "Please enter your full name.";
    if (!email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    if (mode !== "forgot") {
      if (!password) next.password = "Please enter your password.";
      else if (mode === "signup" && password.length < 8)
        next.password = "Password must be at least 8 characters.";
    }
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !isSupabaseConfigured) return;
    setFormError("");
    setSuccess("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (["fullName", "email", "password"] as const).find(
        (k) => found[k],
      );
      if (first) document.getElementById(`auth-${first}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const cleanEmail = email.trim();
      if (mode === "signin") {
        const { error } = await signIn(cleanEmail, password);
        if (error) setFormError(friendlyError(error));
        else navigate(redirectTo, { replace: true });
      } else if (mode === "signup") {
        const { error, needsConfirmation } = await signUp(
          cleanEmail,
          password,
          fullName.trim(),
        );
        if (error) setFormError(friendlyError(error));
        else if (needsConfirmation) {
          setSuccess(
            `Almost there! Check your email (${cleanEmail}) to confirm your account, then sign in.`,
          );
          setPassword("");
        } else navigate(redirectTo, { replace: true });
      } else {
        const { error } = await resetPassword(cleanEmail);
        if (error) setFormError(friendlyError(error));
        else
          setSuccess(
            `If an account exists for ${cleanEmail}, a reset link is on its way. Check your inbox.`,
          );
      }
    } catch (err) {
      setFormError(friendlyError(err as Error));
    } finally {
      setSubmitting(false);
    }
  };

  const fieldProps = (id: keyof Errors) => ({
    id: `auth-${id}`,
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `auth-${id}-error` : undefined,
    disabled: submitting,
  });

  const fieldError = (id: keyof Errors) =>
    errors[id] ? (
      <p id={`auth-${id}-error`} className="mt-1 text-base" style={{ color: "var(--accent-red)" }}>
        {errors[id]}
      </p>
    ) : null;

  const labelClass = "block text-lg font-bold mb-1";
  const disabledAll = submitting || !isSupabaseConfigured;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="nav-sketch">
        <nav
          aria-label="Authentication"
          className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 py-3 min-h-[5rem]"
        >
          <Link to="/" className="nav-wavy-link flex flex-col items-end shrink-0" aria-label="Chanakya AI home">
            <img src={chanakyaLogo} alt="Chanakya AI" className="h-10 sm:h-12 object-contain" />
            <span
              className="text-sm font-bold -mt-2 pr-2 hidden min-[360px]:block"
              style={{ color: "var(--accent-blue)" }}
            >
              Future of Education
            </span>
          </Link>
          <Link to="/" className="btn-sketch-secondary btn-sm">
            Back to home
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
          <aside className="hidden lg:block pr-6">
            <h1
              className="text-5xl font-bold leading-tight"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Grade smarter,
              <br />
              not harder.
            </h1>
            <p className="mt-4 text-xl">
              Upload your syllabus and answer sheets, review the extracted text, and get
              consistent, explainable evaluations in minutes.
            </p>
            <ul className="mt-6 space-y-3 text-lg">
              {[
                "Consistent grading against your own syllabus",
                "Review and confirm before anything is evaluated",
                "Clear, question-by-question results",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle
                    className="h-6 w-6 mt-0.5 shrink-0"
                    style={{ color: "var(--accent-blue)" }}
                    aria-hidden="true"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </aside>

          <section className="panel-sketch w-full max-w-md mx-auto" aria-labelledby="auth-heading">
            {mode !== "forgot" && (
              <div role="tablist" aria-label="Account" className="grid grid-cols-2 gap-3 mb-6">
                {(["signin", "signup"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    id={`auth-tab-${m}`}
                    aria-selected={mode === m}
                    aria-controls="auth-panel"
                    onClick={() => switchMode(m)}
                    className={`${mode === m ? "btn-sketch" : "btn-sketch-secondary"} btn-sm`}
                    style={mode === m ? { background: "var(--postit-yellow)" } : undefined}
                  >
                    {m === "signin" ? "Sign in" : "Create account"}
                  </button>
                ))}
              </div>
            )}

            <div id="auth-panel" role={mode !== "forgot" ? "tabpanel" : undefined} aria-labelledby={mode !== "forgot" ? `auth-tab-${mode}` : undefined}>
              <h2
                id="auth-heading"
                ref={headingRef}
                tabIndex={-1}
                className="text-3xl font-bold outline-none"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {copy[mode].title}
              </h2>
              <p className="mt-1 mb-5 text-lg">{copy[mode].blurb}</p>

              {!isSupabaseConfigured && (
                <div className="notice-sketch mb-5" role="alert">
                  <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Supabase isn't configured yet</p>
                    <p>
                      Copy <code>.env.example</code> to <code>.env</code> and fill in{" "}
                      <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>,
                      then restart the dev server.
                    </p>
                  </div>
                </div>
              )}

              {formError && (
                <div className="notice-sketch mb-5" role="alert" style={{ background: "#ffe3e3" }}>
                  <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <p>{formError}</p>
                </div>
              )}

              {success && (
                <div className="notice-sketch mb-5" role="status">
                  <CheckCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <p>{success}</p>
                </div>
              )}

              <form onSubmit={onSubmit} noValidate className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label htmlFor="auth-fullName" className={labelClass}>
                      Full name
                    </label>
                    <input
                      {...fieldProps("fullName")}
                      type="text"
                      name="name"
                      autoComplete="name"
                      className="input-sketch"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    {fieldError("fullName")}
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    {...fieldProps("email")}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@school.edu"
                    className="input-sketch"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {fieldError("email")}
                </div>

                {mode !== "forgot" && (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label htmlFor="auth-password" className="text-lg font-bold">
                        Password
                      </label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          className="text-base underline"
                          style={{ color: "var(--accent-blue)" }}
                          onClick={() => switchMode("forgot")}
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        {...fieldProps("password")}
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        className="input-sketch pr-12"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Eye className="h-5 w-5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {mode === "signup" && !errors.password && (
                      <p className="mt-1 text-base" style={{ color: "#4a4a4a" }}>
                        At least 8 characters.
                      </p>
                    )}
                    {fieldError("password")}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-sketch w-full"
                  disabled={disabledAll}
                  aria-busy={submitting}
                >
                  {submitting ? "Please wait…" : copy[mode].submit}
                </button>
              </form>

              {mode === "forgot" && (
                <p className="mt-5 text-center text-lg">
                  <button
                    type="button"
                    className="underline"
                    style={{ color: "var(--accent-blue)" }}
                    onClick={() => switchMode("signin")}
                  >
                    Back to sign in
                  </button>
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AuthPage;

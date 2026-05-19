import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  CheckCircle,
  Clock,
  BarChart3,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Globe,
  Award,
  Target,
  Lightbulb,
} from "lucide-react";

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileMenuOpen) setMobileMenuOpen(false);
    }
    if (mobileMenuOpen) {
      requestAnimationFrame(() => firstLinkRef.current?.focus());
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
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
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen?.((open: boolean) => !open)}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-3 text-white transition-colors hover:bg-white/10 md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/documentation"
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium"
              >
                Documentation
              </Link>
              <Link
                to="/workflow/phase1"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-full hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 font-semibold shadow-lg hover:shadow-cyan-500/25"
              >
                Experience Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu: slide-in panel with backdrop */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        className={`fixed inset-0 z-50 md:hidden pointer-events-none transition-all duration-300 ${
          mobileMenuOpen ? "pointer-events-auto" : ""
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute top-0 left-0 right-0 h-full transform transition-transform duration-300 ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex h-full flex-col px-4 pt-6">
            <div className="flex items-center justify-between rounded-b-2xl border-b border-white/10 bg-black/40 px-4 py-3 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Brain className="h-10 w-10 text-cyan-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Chanakya AI
                  </span>
                  <div className="text-xs text-cyan-300 font-medium">
                    Future of Education
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-white transition-colors hover:bg-white/10"
                aria-label="Close menu"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-6 flex flex-1 flex-col items-center justify-start overflow-auto px-4 pb-8">
              <nav className="w-full max-w-md flex flex-col gap-4">
                <Link
                  to="/documentation"
                  ref={firstLinkRef}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center text-base font-semibold text-gray-100 transition-all hover:border-cyan-400/40 hover:bg-white/10 hover:text-cyan-400"
                >
                  Documentation
                </Link>
                <Link
                  to="/workflow/phase1"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-4 text-center text-base font-bold text-white transition-all hover:from-cyan-400 hover:to-purple-500"
                >
                  Experience Demo
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-600/10"></div>
        <div className="relative max-w-4xl sm:max-w-5xl md:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="text-center">
            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-full border border-cyan-400/30 mb-6">
              <Zap className="h-4 w-4 text-cyan-400 mr-2" />
              <span className="text-cyan-300 text-sm font-medium">
                Revolutionary AI Technology
                <br />
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                Chanakya AI
              </span>
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-4 sm:mb-6 font-light">
              The Future of Answer Sheet Evaluation
            </p>

            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
              Revolutionary AI-powered platform that transforms subjective
              answer evaluation from
              <span className="text-red-400 font-semibold">
                {" "}
                weeks to hours
              </span>
              , eliminates human bias, and delivers
              <span className="text-cyan-400 font-semibold">
                {" "}
                consistent, fair grading
              </span>{" "}
              at unprecedented scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16">
              <Link
                to="/workflow/phase1"
                className="group inline-flex items-center px-6 sm:px-10 py-3 sm:py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-lg sm:text-xl font-bold rounded-full hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/30 transform hover:scale-105"
              >
                Experience the Future
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-1">
                  95%
                </div>
                <div className="text-gray-300 text-sm sm:text-base">
                  Faster Evaluation
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">
                  100%
                </div>
                <div className="text-gray-300 text-sm sm:text-base">
                  Bias-Free Grading
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-400 mb-1">
                  ∞
                </div>
                <div className="text-gray-300 text-sm sm:text-base">
                  Scalable Solution
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="py-24 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              The Critical Problem We're Solving
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Traditional answer sheet evaluation is broken. It's time for a
              revolutionary change.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20">
              <Clock className="h-12 w-12 text-red-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Time-Consuming
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Manual evaluation takes weeks, delaying crucial feedback and
                hampering student learning progress.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20">
              <Users className="h-12 w-12 text-orange-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Subjective & Biased
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Different examiners grade the same answer differently, creating
                unfair results and inconsistent standards.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/20">
              <TrendingUp className="h-12 w-12 text-yellow-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Not Scalable
              </h3>
              <p className="text-gray-300 leading-relaxed">
                No reliable solution exists for automating descriptive answer
                evaluation at institutional scale.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Solution */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full border border-green-400/30 mb-6">
              <Lightbulb className="h-4 w-4 text-green-400 mr-2" />
              <span className="text-green-300 text-sm font-medium">
                Innovative Solution
              </span>
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-6">
              Revolutionary AI Technology
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Chanakya AI leverages cutting-edge artificial intelligence to
              transform subjective answer evaluation, making it faster, fairer,
              and more transparent than ever before.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/30 transition-colors">
                <Brain className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                AI-Driven Intelligence
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced natural language processing with contextual
                understanding ensures accurate evaluation aligned with syllabus
                and marking schemes.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500/30 transition-colors">
                <Shield className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Bias-Free Evaluation
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Eliminates human subjectivity and bias, ensuring consistent,
                fair grading for every student regardless of background or
                examiner preferences.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 hover:border-green-400/40 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-green-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-500/30 transition-colors">
                <Zap className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Lightning Fast
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Process thousands of answer sheets in hours instead of weeks,
                with detailed feedback and personalized insights for every
                student.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Impact & Benefits */}
      <div className="py-24 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Transforming Education at Scale
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our impact extends beyond individual institutions to revolutionize
              the entire education ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Education System Benefits */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center mb-6">
                <div className="bg-blue-500/20 p-3 rounded-xl mr-4">
                  <Award className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  For Education System
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Faster Evaluations
                    </div>
                    <div className="text-gray-300 text-sm">
                      Large batches checked in hours, not weeks
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Fair & Consistent Grading
                    </div>
                    <div className="text-gray-300 text-sm">
                      Removes human bias, ensures equal treatment
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Teacher Empowerment
                    </div>
                    <div className="text-gray-300 text-sm">
                      Focus on teaching, not manual checking
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Unlimited Scalability
                    </div>
                    <div className="text-gray-300 text-sm">
                      From schools to competitive exams
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Society Benefits */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center mb-6">
                <div className="bg-purple-500/20 p-3 rounded-xl mr-4">
                  <Globe className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">For Society</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Increased Transparency
                    </div>
                    <div className="text-gray-300 text-sm">
                      Clear marking builds trust in education
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Equal Opportunities
                    </div>
                    <div className="text-gray-300 text-sm">
                      Reduces favoritism, helps all backgrounds
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Quality at Scale
                    </div>
                    <div className="text-gray-300 text-sm">
                      Accessible even in resource-limited areas
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold">
                      Future-Ready Workforce
                    </div>
                    <div className="text-gray-300 text-sm">
                      Faster feedback loops accelerate learning
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Opportunity */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Massive Market Opportunity
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The global education technology market is experiencing
              unprecedented growth, with AI-powered solutions leading the
              transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">$350B</div>
              <div className="text-gray-300 text-sm">
                Global Education Market
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                $25B
              </div>
              <div className="text-gray-300 text-sm">
                EdTech AI Market by 2030
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">1.5B</div>
              <div className="text-gray-300 text-sm">Students Worldwide</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur-sm rounded-2xl p-6 border border-orange-500/20 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">45%</div>
              <div className="text-gray-300 text-sm">Annual Growth Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="pt-24 pb-32 bg-gradient-to-r from-cyan-600/20 to-purple-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Transform Education?
          </h2>
          <p className="text-lg sm:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
            Join the revolution that's making education fairer, faster, and more
            accessible for millions of students worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link
              to="/workflow/phase1"
              className="group w-full sm:w-auto max-w-md flex justify-center items-center px-6 sm:px-12 py-4 sm:py-6 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xl sm:text-2xl font-bold rounded-full hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/30 transform hover:scale-105"
            >
              <span className="flex items-center justify-center">
                Experience the Demo
                <ArrowRight className="ml-3 h-6 w-6 sm:h-7 sm:w-7 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <a
              href="mailto:investors@chanakyaai.com"
              className="w-full sm:w-auto max-w-md flex justify-center items-center px-6 sm:px-12 py-4 sm:py-6 bg-white/8 backdrop-blur-sm text-white text-lg sm:text-2xl font-bold rounded-full border-2 border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-lg border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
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
            </div>
            <div className="flex items-center space-x-8">
              <a
                href="https://github.com/chanakyaai"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="h-7 w-7" />
              </a>
              <a
                href="https://linkedin.com/company/chanakyaai"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-7 w-7" />
              </a>
              <a
                href="mailto:contact@chanakyaai.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-7 w-7" />
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400 text-lg">
              © 2024 Chanakya AI. All rights reserved.
              <span className="text-cyan-400 font-semibold">
                {" "}
                Revolutionizing Education Through AI.
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

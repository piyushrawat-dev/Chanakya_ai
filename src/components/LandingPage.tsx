import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { SquaresBackground } from "./SquaresBackground";
import { RolodexText } from "./RolodexText";
import { SketchyUnderline } from "./SketchyUnderline";
import { CountUp } from "./CountUp";
import TextAnimation from "./ui/scroll-text";
import { SpotlightTestimonial } from "./spotlight-testimonial";
import AuthNavControls from "./AuthNavControls";
import chanakyaLogo from "../assets/chanakya-logo.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);
import {
  Brain,
  CheckCircle,
  Clock,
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
  Lightbulb,
  Pencil,
  BookOpen,
  FileText,
} from "lucide-react";

/* ── hand-drawn inline style helpers ── */
const wobbly = { borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" };
const wobblyMd = { borderRadius: "45% 55% 48% 52% / 52% 46% 54% 48%" };
const wobblyAlt = { borderRadius: "15px 255px 15px 225px / 225px 15px 255px 15px" };
const wobblyCircle1 = { borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%" };
const wobblyCircle2 = { borderRadius: "45% 55% 48% 52% / 52% 46% 54% 48%" };
const wobblyCircle3 = { borderRadius: "50% 50% 46% 54% / 48% 55% 45% 52%" };
const shadow = { boxShadow: "4px 4px 0px 0px #2d2d2d" };
const shadowEmph = { boxShadow: "8px 8px 0px 0px #2d2d2d" };
const shadowHover = { boxShadow: "2px 2px 0px 0px #2d2d2d" };


const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) return;
      const currentScrollY = window.scrollY;
      
      // If scrolling down and past 100px, hide navbar
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        // If scrolling up, show navbar
        setShowNavbar(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true,
    });

    // Hero section
    gsap.from(".hero-elem", {
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "back.out(1.7)",
      delay: 0.1
    });

    // Problem section
    gsap.from(".problem-card", {
      scrollTrigger: {
        trigger: ".problem-section",
        start: "top 60%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: "power2.out"
    });

    // Solution section
    gsap.from(".solution-card", {
      scrollTrigger: {
        trigger: ".solution-section",
        start: "top 60%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: "power2.out"
    });

    // Benefits section
    gsap.from(".benefit-card", {
      scrollTrigger: {
        trigger: ".benefits-section",
        start: "top 60%",
      },
      scale: 0.9,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      ease: "back.out(1.5)"
    });

    // Market section
    gsap.from(".stat-bubble-elem", {
      scrollTrigger: {
        trigger: ".market-section",
        start: "top 60%",
      },
      scale: 0,
      rotation: -15,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "back.out(1.7)"
    });

    return () => {
      if (smoother) {
        smoother.kill();
      }
    };
  }, { scope: containerRef });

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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(id, true, "top top");
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  return (
    <div ref={containerRef} className="min-h-screen relative" style={{ fontFamily: "'Patrick Hand', cursive" }}>
      {/* Animated Paper Grid Background */}
      <div className="fixed inset-0 z-[-1] pointer-events-auto">
        <SquaresBackground 
          direction="diagonal" 
          speed={0.2} 
          borderColor="rgba(0, 0, 0, 0.04)" 
          hoverFillColor="rgba(0, 0, 0, 0.02)" 
          squareSize={50} 
        />
      </div>

      {/* Mobile menu */}
      <div
        id="chanakya-mobile-menu"
        role="dialog"
        aria-modal="true"
        className={`fixed inset-0 z-50 md:hidden pointer-events-none transition-all duration-300 ${
          mobileMenuOpen ? "pointer-events-auto" : ""
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: "rgba(253, 251, 247, 0.85)" }}
        />
        <div
          className={`absolute top-0 left-0 right-0 transform transition-transform duration-300 ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 pt-6" style={{ background: "var(--bg-paper)" }}>
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                borderBottom: "3px solid #2d2d2d",
              }}
            >
              <div className="flex items-center space-x-3">
                <img src={chanakyaLogo} alt="Chanakya AI Logo" className="h-10 object-contain" />

              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2"
                style={{
                  border: "2px solid #2d2d2d",
                  borderRadius: "50%",
                  background: "#fff",
                }}
                aria-label="Close menu"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="#2d2d2d" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center gap-4 pb-8">
              <a
                href="#problem"
                ref={firstLinkRef as any}
                onClick={(e) => scrollToSection(e, "#problem")}
                className="text-lg w-full text-center py-2"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                The Problem
              </a>
              <a
                href="#solution"
                onClick={(e) => scrollToSection(e, "#solution")}
                className="text-lg w-full text-center py-2"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                Our Solution
              </a>
              <a
                href="#benefits"
                onClick={(e) => scrollToSection(e, "#benefits")}
                className="text-lg w-full text-center py-2"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                Impact
              </a>
              <a
                href="#market"
                onClick={(e) => scrollToSection(e, "#market")}
                className="text-lg w-full text-center py-2"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                Market
              </a>
              <AuthNavControls />
            </div>
          </div>
        </div>
      </div>


      {/* ═══════════════════════════════════════════
          NAVIGATION — sketch style
         ═══════════════════════════════════════════ */}
      <nav className={`nav-sketch fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex flex-col items-end">
              <img src={chanakyaLogo} alt="Chanakya AI Logo" className="h-12 object-contain" />
              <div
                className="text-sm"
                style={{ color: "#2d5da1", fontWeight: 700, marginTop: "-10px", paddingRight: "8px" }}
              >
                Future of Education
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen?.((open: boolean) => !open)}
              className="md:hidden p-3"
              style={{
                border: "2px solid #2d2d2d",
                ...wobblyCircle1,
                background: "#fff",
                ...shadowHover,
              }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="#2d2d2d" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#problem"
                onClick={(e) => scrollToSection(e, "#problem")}
                className="text-lg group nav-wavy-link"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                <span className="wavy-underline-hover" data-text="The Problem">The Problem</span>
              </a>
              <a
                href="#solution"
                onClick={(e) => scrollToSection(e, "#solution")}
                className="text-lg group nav-wavy-link"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                <span className="wavy-underline-hover" data-text="Solution">Solution</span>
              </a>
              <a
                href="#benefits"
                onClick={(e) => scrollToSection(e, "#benefits")}
                className="text-lg group nav-wavy-link"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                <span className="wavy-underline-hover" data-text="Impact">Impact</span>
              </a>
              <a
                href="#market"
                onClick={(e) => scrollToSection(e, "#market")}
                className="text-lg group nav-wavy-link"
                style={{ color: "#2d2d2d", fontFamily: "'Patrick Hand', cursive" }}
              >
                <span className="wavy-underline-hover" data-text="Market">Market</span>
              </a>
              <AuthNavControls />
            </div>
          </div>
        </div>
      </nav>

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="h-20" />

      {/* ═══════════════════════════════════════════
          HERO SECTION
         ═══════════════════════════════════════════ */}
      <section className="section-sketch overflow-hidden hero-section">
        <div className="hero-inner max-w-6xl w-full mx-auto px-6 py-6 md:py-8">
          <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
            {/* Left: text */}
            <div className="text-center md:text-left mb-8 md:mb-0">
              <div className="sticky-tag mb-4 hero-elem">
                <Zap className="inline h-4 w-4 mr-1" strokeWidth={3} />
                Revolutionary AI Technology
              </div>

              <h1
                className="hero-title text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight hero-elem"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Chanakya AI
                <span
                  className="inline-block ml-2 text-3xl md:text-5xl"
                  style={{
                    color: "var(--accent-red)",
                    transform: "rotate(8deg)",
                    display: "inline-block",
                  }}
                >
                  !
                </span>
              </h1>

              <p
                className="text-xl md:text-2xl mb-3 hero-elem"
                style={{ color: "#2d2d2d" }}
              >
                The Future of{" "}
                <RolodexText 
                  words={[
                    "Answer Sheet Evaluation",
                    "Student Assessment",
                    "Exam Grading",
                    "Educational Analytics"
                  ]} 
                />
              </p>

              <div className="mb-5 hero-elem">
                <TextAnimation
                  as="p"
                  text="Revolutionary AI-powered platform that transforms subjective answer evaluation from weeks to hours, eliminates human bias, and delivers consistent, fair grading at unprecedented scale."
                  classname="text-lg md:text-xl leading-relaxed !uppercase-none !normal-case"
                  direction="up"
                  variants={{
                    hidden: { filter: 'blur(4px)', opacity: 0, y: 20 },
                    visible: {
                      filter: 'blur(0px)',
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.3 },
                    },
                  }}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start hero-elem">
                <Link
                  to="/workflow/phase1"
                  className="btn-sketch text-lg md:text-xl px-8 py-4"
                >
                  Get Started
                  <ArrowRight className="ml-3 h-6 w-6" strokeWidth={2.5} />
                </Link>
              </div>

              {/* Hand-drawn arrow pointing to CTA (desktop only) */}
              <div className="hero-arrow hidden md:block mt-2 ml-16 hero-elem">
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" className="inline-block align-middle">
                  <path
                    d="M100 25 C 70 30, 40 20, 15 5"
                    stroke="#2d2d2d"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25 5 L15 5 L18 15"
                    stroke="#2d2d2d"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="text-sm ml-2"
                  style={{ color: "rgba(45,45,45,0.5)", fontStyle: "italic" }}
                >
                  try it now!
                </span>
              </div>
            </div>

            {/* Right: sketch image placeholder with corner frames */}
            <div className="relative hero-elem">
              <div
                className="relative mx-auto"
                style={{
                  maxWidth: 400,
                  aspectRatio: "4/3",
                  border: "3px solid #2d2d2d",
                  ...wobblyMd,
                  ...shadow,
                  background: "#fff",
                  overflow: "hidden",
                }}
              >
                {/* Corner frame marks */}
                <svg className="absolute top-3 left-3" width="30" height="30" viewBox="0 0 30 30">
                  <path d="M0 15 L0 0 L15 0" stroke="#2d2d2d" strokeWidth="2.5" fill="none" />
                </svg>
                <svg className="absolute top-3 right-3" width="30" height="30" viewBox="0 0 30 30">
                  <path d="M15 0 L30 0 L30 15" stroke="#2d2d2d" strokeWidth="2.5" fill="none" />
                </svg>
                <svg className="absolute bottom-3 left-3" width="30" height="30" viewBox="0 0 30 30">
                  <path d="M0 15 L0 30 L15 30" stroke="#2d2d2d" strokeWidth="2.5" fill="none" />
                </svg>
                <svg className="absolute bottom-3 right-3" width="30" height="30" viewBox="0 0 30 30">
                  <path d="M15 30 L30 30 L30 15" stroke="#2d2d2d" strokeWidth="2.5" fill="none" />
                </svg>

                {/* Sketch illustration inside */}
                <div className="flex flex-col items-center justify-center h-full p-8">
                  <Brain className="h-20 w-20 mb-4" style={{ color: "#2d2d2d" }} strokeWidth={1.5} />
                  <div className="flex gap-3 mb-3">
                    <FileText className="h-8 w-8" style={{ color: "var(--accent-blue)" }} strokeWidth={2} />
                    <Pencil className="h-8 w-8" style={{ color: "var(--accent-red)" }} strokeWidth={2} />
                    <BookOpen className="h-8 w-8" style={{ color: "#2d2d2d" }} strokeWidth={2} />
                  </div>
                  <p
                    className="text-center text-sm"
                    style={{ color: "rgba(45,45,45,0.5)", fontStyle: "italic" }}
                  >
                    AI-powered evaluation
                  </p>
                </div>
              </div>

              {/* Decorative bouncing circle (desktop only) */}
              <div
                className="hidden md:block absolute -top-6 -right-6 bounce-gentle"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--postit-yellow)",
                  border: "2px solid #2d2d2d",
                  ...wobblyCircle2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap className="h-5 w-5" style={{ color: "#2d2d2d" }} strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="hero-stats grid grid-cols-4 gap-3 md:gap-6 mt-6 md:mt-8 max-w-4xl mx-auto">
            {[
              { value: "95%", label: "Faster Evaluation", shape: wobblyCircle1 },
              { value: "100%", label: "Bias-Free Grading", shape: wobblyCircle2 },
              { value: "∞", label: "Scalable Solution", shape: wobblyCircle3 },
              { value: "24/7", label: "Always Available", shape: wobblyCircle1 },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className="stat-bubble hero-stat-bubble"
                  style={{
                    ...stat.shape,
                    transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                  }}
                >
                  <div
                    className="text-xl md:text-2xl"
                    style={{ fontFamily: "'Kalam', cursive", fontWeight: 700, color: "var(--accent-red)" }}
                  >
                    <CountUp value={stat.value} />
                  </div>
                </div>
                <div
                  className="mt-2 text-sm md:text-base text-center"
                  style={{ color: "#2d2d2d" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider-dashed" />

      {/* ═══════════════════════════════════════════
          PROBLEM STATEMENT
         ═══════════════════════════════════════════ */}
      <section id="problem" className="section-sketch-alt problem-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="sticky-tag mb-4">📌 The Problem</div>
            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              What's Broken in the <SketchyUnderline>Evaluation?</SketchyUnderline>
            </h2>
            <TextAnimation
              as="p"
              text="Traditional answer sheet evaluation is broken. It's time for a revolutionary change."
              classname="text-lg md:text-xl max-w-3xl mx-auto !normal-case"
              direction="up"
              variants={{
                hidden: { filter: 'blur(4px)', opacity: 0, y: 15 },
                visible: {
                  filter: 'blur(0px)',
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3 },
                },
              }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Time-Consuming",
                desc: "Manual evaluation takes weeks, delaying crucial feedback and hampering student learning progress.",
                rotation: "rotate(-2deg)",
                decoration: "decoration-tape",
              },
              {
                icon: Users,
                title: "Subjective & Biased",
                desc: "Different examiners grade the same answer differently, creating unfair results and inconsistent standards.",
                rotation: "rotate(1deg)",
                decoration: "decoration-tack",
              },
              {
                icon: TrendingUp,
                title: "Not Scalable",
                desc: "No reliable solution exists for automating descriptive answer evaluation at institutional scale.",
                rotation: "rotate(-1deg)",
                decoration: "decoration-tape",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`card-sketch problem-card ${item.decoration}`}
                style={{
                  transform: item.rotation,
                  ...wobblyMd,
                }}
              >
                <div className="icon-circle mb-5">
                  <item.icon className="h-6 w-6" style={{ color: "var(--accent-red)" }} strokeWidth={2.5} />
                </div>
                <h3
                  className="text-xl md:text-2xl mb-3"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: "rgba(45,45,45,0.7)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider-dashed" />

      {/* ═══════════════════════════════════════════
          SOLUTION / FEATURES
         ═══════════════════════════════════════════ */}
      <section id="solution" className="section-sketch solution-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="sticky-tag mb-4">
              <Lightbulb className="inline h-4 w-4 mr-1" strokeWidth={3} />
              Our Solution
            </div>
            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <SketchyUnderline color="var(--accent-blue)">Revolutionary</SketchyUnderline> AI Technology
            </h2>
            <TextAnimation
              as="p"
              text="Chanakya AI leverages cutting-edge artificial intelligence to transform subjective answer evaluation, making it faster, fairer, and more transparent than ever before."
              classname="text-lg md:text-xl max-w-4xl mx-auto !normal-case"
              direction="up"
              variants={{
                hidden: { filter: 'blur(4px)', opacity: 0, y: 15 },
                visible: {
                  filter: 'blur(0px)',
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3 },
                },
              }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Brain,
                title: "AI-Driven Intelligence",
                desc: "Advanced natural language processing with contextual understanding ensures accurate evaluation aligned with syllabus and marking schemes.",
                rotation: "rotate(1deg)",
              },
              {
                icon: Shield,
                title: "Bias-Free Evaluation",
                desc: "Eliminates human subjectivity and bias, ensuring consistent, fair grading for every student regardless of background or examiner preferences.",
                rotation: "rotate(-1.5deg)",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Process thousands of answer sheets in hours instead of weeks, with detailed feedback and personalized insights for every student.",
                rotation: "rotate(0.5deg)",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card-postit decoration-tack solution-card"
                style={{
                  transform: item.rotation,
                  ...wobblyMd,
                }}
              >
                <div className="icon-circle mb-5">
                  <item.icon className="h-6 w-6" style={{ color: "#2d2d2d" }} strokeWidth={2.5} />
                </div>
                <h3
                  className="text-xl md:text-2xl mb-3"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: "rgba(45,45,45,0.7)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Squiggly connecting line (desktop only) */}
          <div className="hidden md:flex justify-center -mt-8 mb-8">
            <svg width="600" height="30" viewBox="0 0 600 30">
              <path
                d="M0 15 Q 50 0, 100 15 Q 150 30, 200 15 Q 250 0, 300 15 Q 350 30, 400 15 Q 450 0, 500 15 Q 550 30, 600 15"
                stroke="#2d2d2d"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 4"
                opacity="0.3"
              />
            </svg>
          </div>
        </div>
      </section>

      <hr className="divider-dashed" />

      {/* ═══════════════════════════════════════════
          IMPACT & BENEFITS
         ═══════════════════════════════════════════ */}
      <section id="benefits" className="section-sketch-alt benefits-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Transforming <SketchyUnderline color="var(--accent-red)">Education</SketchyUnderline> at Scale
            </h2>
            <TextAnimation
              as="p"
              text="Our impact extends beyond individual institutions to revolutionize the entire education ecosystem."
              classname="text-lg md:text-xl max-w-3xl mx-auto !normal-case"
              direction="up"
              variants={{
                hidden: { filter: 'blur(4px)', opacity: 0, y: 15 },
                visible: {
                  filter: 'blur(0px)',
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3 },
                },
              }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Education System */}
            <div
              className="card-sketch decoration-tape benefit-card"
              style={{ ...wobblyAlt, transform: "rotate(-0.5deg)" }}
            >
              <div className="flex items-center mb-6">
                <div className="icon-circle mr-4">
                  <Award className="h-6 w-6" style={{ color: "var(--accent-blue)" }} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl" style={{ fontFamily: "'Kalam', cursive" }}>
                  For Education System
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Faster Evaluations", desc: "Large batches checked in hours, not weeks" },
                  { title: "Fair & Consistent Grading", desc: "Removes human bias, ensures equal treatment" },
                  { title: "Teacher Empowerment", desc: "Focus on teaching, not manual checking" },
                  { title: "Unlimited Scalability", desc: "From schools to competitive exams" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <CheckCircle
                      className="h-5 w-5 mr-3 mt-1 flex-shrink-0"
                      style={{ color: "var(--accent-blue)" }}
                      strokeWidth={2.5}
                    />
                    <div>
                      <div className="font-bold" style={{ fontFamily: "'Kalam', cursive" }}>
                        {item.title}
                      </div>
                      <div className="text-sm" style={{ color: "rgba(45,45,45,0.6)" }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Society */}
            <div
              className="card-sketch decoration-tack benefit-card"
              style={{ ...wobblyMd, transform: "rotate(0.5deg)" }}
            >
              <div className="flex items-center mb-6">
                <div className="icon-circle mr-4">
                  <Globe className="h-6 w-6" style={{ color: "var(--accent-red)" }} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl" style={{ fontFamily: "'Kalam', cursive" }}>
                  For Students
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Increased Transparency", desc: "Clear marking builds trust in education" },
                  { title: "Equal Opportunities", desc: "Reduces favoritism, helps all backgrounds" },
                  { title: "Quality at Scale", desc: "Accessible even in resource-limited areas" },
                  { title: "Future-Ready Workforce", desc: "Faster feedback loops accelerate learning" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <CheckCircle
                      className="h-5 w-5 mr-3 mt-1 flex-shrink-0"
                      style={{ color: "var(--accent-blue)" }}
                      strokeWidth={2.5}
                    />
                    <div>
                      <div className="font-bold" style={{ fontFamily: "'Kalam', cursive" }}>
                        {item.title}
                      </div>
                      <div className="text-sm" style={{ color: "rgba(45,45,45,0.6)" }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider-dashed" />

      {/* Testimonials section */}
      <SpotlightTestimonial />

      <hr className="divider-dashed" />

      {/* ═══════════════════════════════════════════
          MARKET OPPORTUNITY
         ═══════════════════════════════════════════ */}
      <section id="market" className="section-sketch market-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Massive Market <SketchyUnderline color="var(--accent-blue)">Opportunity</SketchyUnderline>
            </h2>
            <TextAnimation
              as="p"
              text="The global education technology market is experiencing unprecedented growth, with AI-powered solutions leading the transformation."
              classname="text-lg md:text-xl max-w-3xl mx-auto !normal-case"
              direction="up"
              variants={{
                hidden: { filter: 'blur(4px)', opacity: 0, y: 15 },
                visible: {
                  filter: 'blur(0px)',
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3 },
                },
              }}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "$350B", label: "Global Education Market", rotation: "rotate(-2deg)", shape: wobblyCircle1 },
              { value: "$25B", label: "EdTech AI Market by 2030", rotation: "rotate(1deg)", shape: wobblyCircle2 },
              { value: "1.5B", label: "Students Worldwide", rotation: "rotate(-1deg)", shape: wobblyCircle3 },
              { value: "45%", label: "Annual Growth Rate", rotation: "rotate(2deg)", shape: wobblyCircle1 },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className="stat-bubble stat-bubble-elem"
                  style={{
                    ...stat.shape,
                    background: "var(--postit-yellow)",
                    transform: stat.rotation,
                    ...shadow,
                  }}
                >
                  <div
                    className="text-lg md:text-2xl"
                    style={{ fontFamily: "'Kalam', cursive", fontWeight: 700, color: "var(--accent-red)" }}
                  >
                    <CountUp value={stat.value} />
                  </div>
                </div>
                <div
                  className="mt-2 text-sm md:text-base text-center"
                  style={{ color: "#2d2d2d" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider-dashed" />

      {/* ═══════════════════════════════════════════
          CTA SECTION
         ═══════════════════════════════════════════ */}
      <section className="section-sketch-alt">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div
            className="relative p-8 md:p-12"
            style={{
              background: "#fff",
              border: "3px solid #2d2d2d",
              ...wobbly,
              ...shadowEmph,
            }}
          >
            {/* Tape decoration on top */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2"
              style={{
                width: 100,
                height: 24,
                background: "rgba(200, 200, 200, 0.45)",
                borderRadius: 2,
                transform: "translateX(-50%) rotate(-3deg)",
              }}
            />

            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Ready to Transform the Education System
              <span
                style={{
                  color: "var(--accent-red)",
                  display: "inline-block",
                  transform: "rotate(5deg)",
                  marginLeft: 4,
                }}
              >
                ?
              </span>
            </h2>
            <div className="mb-8">
              <TextAnimation
                as="p"
                text="Join the revolution that's making education fairer, faster, and more accessible for millions of students worldwide."
                classname="text-lg md:text-xl leading-relaxed !normal-case"
                direction="up"
                variants={{
                  hidden: { filter: 'blur(6px)', opacity: 0, y: 20 },
                  visible: {
                    filter: 'blur(0px)',
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.3 },
                  },
                }}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/workflow/phase1"
                className="btn-sketch text-lg md:text-xl px-8 py-4"
              >
                Get Started
                <ArrowRight className="ml-3 h-6 w-6" strokeWidth={2.5} />
              </Link>
              <a
                href="mailto:investors@chanakyaai.com"
                className="btn-sketch-secondary text-lg md:text-xl px-8 py-4"
              >
                Partner With Us
              </a>
            </div>
          </div>

          {/* Dashed circle overlay (desktop) */}
          <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2">
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle
                cx="30" cy="30" r="25"
                stroke="#2d2d2d"
                strokeWidth="2"
                strokeDasharray="6 4"
                fill="none"
                opacity="0.2"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
         ═══════════════════════════════════════════ */}
      <footer className="footer-sketch">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <div className="flex flex-col items-end mb-6 md:mb-0">
              <img src={chanakyaLogo} alt="Chanakya AI Logo" className="h-10 object-contain" />
              <div className="text-sm" style={{ color: "var(--accent-blue)", fontWeight: 700, marginTop: "-2px", paddingRight: "6px" }}>
                Future of Education
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <a
                href="https://github.com/chanakyaai"
                aria-label="GitHub"
                className="inline-flex items-center justify-center"
                style={{
                  width: 42,
                  height: 42,
                  border: "2px solid #2d2d2d",
                  borderRadius: "50%",
                  background: "#fff",
                  ...shadowHover,
                }}
              >
                <Github className="h-5 w-5" style={{ color: "#2d2d2d" }} strokeWidth={2.5} />
              </a>
              <a
                href="https://linkedin.com/company/chanakyaai"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center"
                style={{
                  width: 42,
                  height: 42,
                  border: "2px solid #2d2d2d",
                  borderRadius: "50%",
                  background: "#fff",
                  ...shadowHover,
                }}
              >
                <Linkedin className="h-5 w-5" style={{ color: "#2d2d2d" }} strokeWidth={2.5} />
              </a>
              <a
                href="mailto:contact@chanakyaai.com"
                aria-label="Email"
                className="inline-flex items-center justify-center"
                style={{
                  width: 42,
                  height: 42,
                  border: "2px solid #2d2d2d",
                  borderRadius: "50%",
                  background: "#fff",
                  ...shadowHover,
                }}
              >
                <Mail className="h-5 w-5" style={{ color: "#2d2d2d" }} strokeWidth={2.5} />
              </a>
            </div>
          </div>
          <div
            style={{
              borderTop: "2px dashed #2d2d2d",
              paddingTop: "1.5rem",
              textAlign: "center",
              opacity: 0.7,
            }}
          >
            <TextAnimation
              as="p"
              text="© 2026 Chanakya AI. All rights reserved. Revolutionizing Education Through AI."
              classname="text-base !normal-case"
              lineAnime={true}
              direction="up"
              variants={{
                hidden: { filter: 'blur(4px)', opacity: 0, y: 10 },
                visible: {
                  filter: 'blur(0px)',
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4 },
                },
              }}
            />
          </div>
        </div>
      </footer>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;



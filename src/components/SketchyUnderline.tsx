import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SketchyUnderlineProps {
  children: React.ReactNode;
  color?: string;
  delay?: number;
}

export function SketchyUnderline({ children, color = "var(--accent-red)", delay = 0.1 }: SketchyUnderlineProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();

    // Hide the line completely by offsetting the dash
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Animate left→right: offset goes from full length down to 0,
    // revealing the path from its start point to its end point.
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1,
      delay: delay,
      ease: "power1.out", // starts quick, slows at the end — like a hand lifting
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: containerRef });

  return (
    <span ref={containerRef} className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      {/*
        Key design decisions:
        - The SVG is 108% wide and offset -4% left so the line
          slightly overshoots both edges of the word (like real marker strokes do).
        - preserveAspectRatio="none" lets the path stretch to match any word width.
        - NO vectorEffect — we want the stroke to scale with the container.
        - The path itself is a gentle S-curve, mimicking a natural hand motion:
          starts slightly low, dips a touch, then rises at the end.
      */}
      <svg
        className="absolute pointer-events-none"
        style={{
          left: "-4%",
          width: "108%",
          bottom: "-0.15em",
          height: "0.35em",
          overflow: "visible",
        }}
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M 0,5 C 40,9 80,9 120,5 S 180,2 200,5"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

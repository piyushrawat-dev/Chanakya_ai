import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface CountUpProps {
  /** The final display string, e.g. "$350B", "95%", "24/7", "∞" */
  value: string;
  /** Duration in seconds */
  duration?: number;
}

/**
 * Parses a stat string like "$350B" into { prefix: "$", number: 350, suffix: "B", decimals: 0 }.
 * For values like "1.5B", decimals = 1.
 * Non-numeric values (e.g. "∞", "24/7") return null — they'll be displayed statically.
 */
function parseStatValue(value: string): {
  prefix: string;
  number: number;
  suffix: string;
  decimals: number;
} | null {
  // Match optional leading non-digits, then a number (with optional decimal), then trailing non-digits
  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const prefix = match[1];
  const num = parseFloat(match[2]);
  const suffix = match[3];
  const decimalPart = match[2].includes(".") ? match[2].split(".")[1].length : 0;

  return { prefix, number: num, suffix, decimals: decimalPart };
}

export function CountUp({ value, duration = 3 }: CountUpProps) {
  const parsed = parseStatValue(value);
  const containerRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : value);

  useGSAP(() => {
    if (!parsed) return; // Non-numeric values like "∞" or "24/7" — just show them

    const obj = { val: 0 };

    gsap.to(obj, {
      val: parsed.number,
      duration: duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        const current = parsed.decimals > 0
          ? obj.val.toFixed(parsed.decimals)
          : Math.round(obj.val).toString();
        setDisplay(`${parsed.prefix}${current}${parsed.suffix}`);
      },
    });
  }, { scope: containerRef });

  return <span ref={containerRef}>{display}</span>;
}

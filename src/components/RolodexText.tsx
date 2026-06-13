import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface RolodexTextProps {
  words: string[];
  className?: string;
}

export const RolodexText: React.FC<RolodexTextProps> = ({ words, className = "" }) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  
  useGSAP(() => {
    const wordElements = gsap.utils.toArray<HTMLElement>(".rolodex-word", containerRef.current);
    if (wordElements.length < 2) return;
    
    // Set initial states: all hidden and rotated down, except the first one
    gsap.set(wordElements, { 
      opacity: 0, 
      rotationX: 90,
      transformOrigin: "50% 50% -30px" 
    });
    gsap.set(wordElements[0], { opacity: 1, rotationX: 0 });

    let currentIndex = 0;
    let timer: gsap.core.Tween;

    function playNext() {
      const currentWord = wordElements[currentIndex];
      const nextIndex = (currentIndex + 1) % wordElements.length;
      const nextWord = wordElements[nextIndex];

      const tl = gsap.timeline({
        onComplete: () => {
          currentIndex = nextIndex;
          timer = gsap.delayedCall(2.5, playNext);
        }
      });

      // Animate current word OUT
      tl.to(currentWord, {
        rotationX: -90,
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      });

      // Animate next word IN
      tl.fromTo(nextWord, {
        rotationX: 90,
        opacity: 0,
      }, {
        rotationX: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.inOut"
      }, "<0.1");
    }

    // Start the first animation
    timer = gsap.delayedCall(2.5, playNext);

    return () => {
      if (timer) timer.kill();
      gsap.killTweensOf(wordElements);
    };

  }, { scope: containerRef });

  return (
    <span
      ref={containerRef}
      className={`inline-grid ${className}`}
      style={{ perspective: "1200px" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="rolodex-word"
          style={{
            gridArea: "1 / 1",
            justifySelf: "start",
            transformStyle: "preserve-3d",
            display: "inline-block", // ensure transform properties apply correctly
            opacity: i === 0 ? 1 : 0
          }}
        >
          <span className="wavy-underline">{word}</span>
        </span>
      ))}
    </span>
  );
};

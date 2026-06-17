// @ts-nocheck

'use client';

import { cn } from '@/lib/utils';
import { type HTMLMotionProps, motion, useInView } from 'motion/react';
import React, { useEffect, useRef } from 'react';
import type { JSX } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';

const flipDirection = (d: Direction): Direction => {
  const map: Record<Direction, Direction> = {
    up: 'down',
    down: 'up',
    left: 'right',
    right: 'left',
  };
  return map[d];
};

const flipVariant = (v: any) => {
  if (!v) return v;
  const flipped = { ...v };
  if (typeof flipped.y === 'number') flipped.y = -flipped.y;
  if (typeof flipped.x === 'number') flipped.x = -flipped.x;
  if (typeof flipped.translateY === 'number') flipped.translateY = -flipped.translateY;
  if (typeof flipped.translateX === 'number') flipped.translateX = -flipped.translateX;
  return flipped;
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const generateVariants = (direction: Direction): { hidden: any; visible: any } => {
  const axis = direction === 'left' || direction === 'right' ? 'X' : 'Y';
  const value = direction === 'right' || direction === 'down' ? 100 : -100;

  return {
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
      [`translate${axis}`]: value,
    },
    visible: {
      filter: 'blur(0px)',
      opacity: 1,
      [`translate${axis}`]: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };
};

const defaultViewport = { amount: 0.3, margin: '0px 0px 0px 0px' };

const scrollDir = { current: 'down' as 'up' | 'down' };
let lastY = 0;
let listenerAttached = false;

function ensureScrollListener() {
  if (listenerAttached) return;
  listenerAttached = true;
  lastY = typeof window !== 'undefined' ? window.scrollY : 0;
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      scrollDir.current = y >= lastY ? 'down' : 'up';
      lastY = y;
    },
    { passive: true },
  );
}

const TextAnimation = ({
  as = 'h1',
  text,
  classname = '',
  viewport = defaultViewport,
  variants,
  direction = 'down',
  letterAnime = false,
  lineAnime = false,
}: {
  text: string;
  classname?: string;
  as?: keyof JSX.IntrinsicElements;
  viewport?: {
    amount?: number;
    margin?: string;
    once?: boolean;
  };
  variants?: {
    hidden?: any;
    visible?: any;
  };
  direction?: Direction;
  letterAnime?: boolean;
  lineAnime?: boolean;
}) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    amount: viewport.amount ?? 0.3,
    margin: viewport.margin,
    once: viewport.once,
  });

  useEffect(() => {
    ensureScrollListener();
  }, []);

  const effectiveDir = scrollDir.current === 'up' ? flipDirection(direction) : direction;

  let baseVariants;
  if (variants) {
    baseVariants = scrollDir.current === 'up'
      ? { hidden: flipVariant(variants.hidden), visible: variants.visible }
      : variants;
  } else {
    baseVariants = generateVariants(effectiveDir);
  }

  const modifiedVariants = {
    hidden: baseVariants.hidden,
    visible: { ...baseVariants.visible },
  };

  const MotionComponent = motion[as as keyof typeof motion] as React.ComponentType<
    HTMLMotionProps<any>
  >;

  return (
    <MotionComponent
      ref={ref}
      initial='hidden'
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className={cn(`inline-block dark:text-white text-black uppercase`, classname)}
    >
      {lineAnime ? (
        <motion.span className={`inline-block`} variants={modifiedVariants}>
          {text}
        </motion.span>
      ) : (
        <>
          {text.split(' ').map((word: string, index: number) => (
            <motion.span
              key={`${word}-${index}`}
              className={`inline-block`}
              variants={letterAnime === false ? modifiedVariants : {}}
            >
              {letterAnime ? (
                <>
                  {word.split('').map((letter: string, letterIndex: number) => (
                    <motion.span
                      key={letterIndex}
                      className={`inline-block`}
                      variants={modifiedVariants}
                    >
                      {letter}
                    </motion.span>
                  ))}
                  &nbsp;
                </>
              ) : (
                <>{word}&nbsp;</>
              )}
            </motion.span>
          ))}
        </>
      )}
    </MotionComponent>
  );
};

export default TextAnimation;

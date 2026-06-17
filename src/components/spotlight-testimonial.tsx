import { cn } from '@/lib/utils'
import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { TimelineAnimation } from '@/components/ui/timeline-animation'
import { SketchyUnderline } from './SketchyUnderline'
import TextAnimation from './ui/scroll-text'

const testimonials = [
  {
    id: 1,
    quote: 'With Chanakya AI, we evaluated over 50,000 subjective answer sheets in just',
    highlight: '3 days instead of 3 weeks',
    quoteEnd: '. The consistency in grading is remarkable and completely bias-free.',
    name: 'Dr. Ramesh Kumar',
    role: 'Controller of Examinations at State Technical University',
    url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&auto=format&fit=crop',
  },
  {
    id: 2,
    quote:
      'The transition to AI-assisted grading has been seamless. Our professors saved',
    highlight: '90% of manual checking time',
    quoteEnd: ', allowing them to focus on mentoring students and improving curriculum quality.',
    name: 'Prof. Sarah Jenkins',
    role: 'Dean of Academic Affairs at Global Institute of Technology',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=250&auto=format&fit=crop',
  },
  {
    id: 3,
    quote:
      "Chanakya AI's detailed question-by-question analytics helped us identify",
    highlight: 'critical learning gaps',
    quoteEnd: ' across our student cohorts. It is far more than just a grading tool.',
    name: 'Aditya Sen',
    role: 'Registrar at National Testing Agency',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
  },
]

/* hand-drawn style helpers */
const wobbly = { borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" };
const wobblyMd = { borderRadius: "45% 55% 48% 52% / 52% 46% 54% 48%" };
const wobblyCircle1 = { borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%" };
const shadowEmph = { boxShadow: "8px 8px 0px 0px #2d2d2d" };

export const SpotlightTestimonial: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isHovered) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [isHovered])

  const handleDotClick = (index: number) => {
    setActiveIndex(index)
  }

  const activeTestimonial = testimonials[activeIndex]

  return (
    <section
      id="testimonials"
      ref={timelineRef}
      className="section-sketch overflow-hidden py-16 md:py-24"
      style={{ fontFamily: "'Patrick Hand', cursive" }}
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <div className="sticky-tag mb-4">💬 Testimonials</div>
        <h2
          className="text-3xl md:text-5xl mb-4"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          Trusted by <SketchyUnderline color="var(--accent-red)">Educators & Institutions</SketchyUnderline>
        </h2>
        <TextAnimation
          as="p"
          text="See how leading educational institutes and examination boards are transforming their evaluation workflows with Chanakya AI."
          classname="text-lg md:text-xl text-zinc-700 max-w-3xl mx-auto !normal-case"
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

      <div className="max-w-3xl mx-auto px-6 flex flex-col items-center">
        {/* Testimonial Quote Bubble Card */}
        <div
          className="w-full relative p-8 md:p-12 mb-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            background: "#fff",
            border: "3px solid #2d2d2d",
            ...wobbly,
            ...shadowEmph,
          }}
        >
          {/* Decorative Tape decoration on top left */}
          <div
            className="absolute -top-3 left-10"
            style={{
              width: 90,
              height: 24,
              background: "rgba(200, 200, 200, 0.45)",
              borderRadius: 2,
              transform: "rotate(-3deg)",
            }}
          />

          <TimelineAnimation
            animationNum={2}
            timelineRef={timelineRef}
            className="relative min-h-[220px] md:min-h-[160px] flex items-center justify-center mb-6"
          >
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeTestimonial?.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className="text-xl md:text-2xl tracking-wide text-zinc-900 text-center leading-relaxed"
                style={{ fontFamily: "'Kalam', cursive", fontWeight: 400 }}
              >
                "{activeTestimonial?.quote}{' '}
                <span className="text-red-500 font-bold">
                  {activeTestimonial?.highlight}
                </span>{' '}
                {activeTestimonial?.quoteEnd}"
              </motion.blockquote>
            </AnimatePresence>
          </TimelineAnimation>

          {/* User Bio */}
          <div className="flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial?.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="mb-3 p-1"
                  style={{
                    border: "2px solid #2d2d2d",
                    ...wobblyCircle1,
                    background: "#fff",
                  }}
                >
                  <img
                    src={activeTestimonial?.url}
                    alt={activeTestimonial?.name}
                    className="size-14 object-cover"
                    style={{ ...wobblyCircle1 }}
                  />
                </div>

                <p className="text-lg font-bold text-zinc-900 leading-tight">
                  {activeTestimonial?.name}
                </p>
                <p className="text-sm text-zinc-500 font-medium">
                  {activeTestimonial?.role}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Dots */}
        <TimelineAnimation
          animationNum={3}
          timelineRef={timelineRef}
          className="flex gap-2"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={cn(
                'h-3 w-3 rounded-full transition-all duration-300 cursor-pointer border border-zinc-800 hover:bg-zinc-800',
                index === activeIndex ? 'bg-zinc-800' : 'bg-white'
              )}
              style={{
                ...wobblyMd,
              }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </TimelineAnimation>
      </div>
    </section>
  )
}

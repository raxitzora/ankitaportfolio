
"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
} from "motion/react";

import WelcomeText from "./WelcomeText";

// ===============================
// PROFESSIONAL DETAILS
// ===============================

const details = [
  {
    label: "AHMEDABAD, INDIA",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-4"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    label: "GRAPHIC DESIGNER",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-4"
      >
        <path d="m15 5 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z" />
        <path d="M13 7 17 11" />
      </svg>
    ),
  },
  {
    label: "AI GENERALIST",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-4"
      >
        <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    ),
  },
  {
    label: "VIDEO EDITOR",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-4"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3V9Z" />
      </svg>
    ),
  },
];

// ===============================
// BACKGROUND DOTS
// ===============================

const dots = [
  {
    position: "top-[28%] left-[35%]",
    color: "bg-[#759900] dark:bg-[#C6FF00]",
    size: "size-2",
  },
  {
    position: "bottom-[22%] right-[28%]",
    color: "bg-[#7043BA] dark:bg-[#A78BFA]",
    size: "size-3",
  },
  {
    position: "bottom-[12%] left-[18%]",
    color: "bg-[#E85D3C] dark:bg-[#FF7959]",
    size: "size-1.5",
  },
];

// ===============================
// BACKGROUND SPARKLES
// ===============================

const sparkles = [
  {
    position: "top-[16%] left-[28%]",
    color: "text-[#759900] dark:text-[#C6FF00]",
    size: "size-3 sm:size-4",
  },
  {
    position: "top-[34%] right-[20%]",
    color: "text-[#7043BA] dark:text-[#A78BFA]",
    size: "size-2 sm:size-3",
  },
  {
    position: "bottom-[30%] left-[14%]",
    color: "text-[#E85D3C] dark:text-[#FF7959]",
    size: "size-3 sm:size-5",
  },
  {
    position: "bottom-[14%] right-[40%]",
    color: "text-neutral-500 dark:text-[#F5F0E8]",
    size: "size-2 sm:size-4",
  },
  {
    position: "top-[18%] right-[30%]",
    color: "text-[#E85D3C] dark:text-[#FF7959]",
    size: "size-2 sm:size-3",
  },
];

// ===============================
// REUSABLE SPARKLE
// ===============================

const Sparkle = ({
  className,
  active,
  duration = 2.5,
  delay = 0,
  repeatDelay = 1,
}) => (
  <motion.svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    initial={false}
    animate={
      active
        ? {
            opacity: [0, 0.9, 0],
            scale: [0, 1.3, 0],
            rotate: [0, 90, 180],
          }
        : {
            opacity: 0.3,
            scale: 1,
            rotate: 0,
          }
    }
    transition={
      active
        ? {
            duration,
            delay,
            repeat: Infinity,
            repeatDelay,
            ease: "easeInOut",
          }
        : { duration: 0 }
    }
    className={`absolute pointer-events-none
      transition-colors duration-300
      motion-reduce:transition-none
      ${className}`}
  >
    <path
      d="M10 0L12 8L20 10L12 12
        L10 20L8 12L0 10L8 8Z"
      fill="currentColor"
    />
  </motion.svg>
);

// ===============================
// HOME TOP COMPONENT
// ===============================

const HomeTop = () => {
  const sectionRef = useRef(null);

  const reduceMotion = useReducedMotion();

  const isInView = useInView(sectionRef, {
    amount: 0.05,
  });

  const active = isInView && !reduceMotion;

  // Shared animation configuration
  const loop = (duration, delay = 0) =>
    active
      ? {
          duration,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }
      : { duration: 0 };

  return (
 <section
 id="home"
  ref={sectionRef}
  className="scroll-mt-24 relative isolate w-full min-h-svh
    overflow-hidden flex flex-col justify-center

    bg-[#F0EEE9] text-[#242424]
    dark:bg-black dark:text-white

    transition-colors duration-300 ease-in-out
    motion-reduce:transition-none"
>
      {/* =========================
          ANIMATED CREATIVE BACKGROUND
      ========================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          pointer-events-none overflow-hidden"
      >
        {/* =========================
            LIGHT MODE GRID
        ========================= */}

        <div
          className="absolute inset-0
            opacity-100 dark:opacity-0
            transition-opacity duration-300 ease-in-out
            motion-reduce:transition-none

            [background-image:radial-gradient(circle,#00000018_0.7px,transparent_0.8px),linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]"
        />

        {/* =========================
            DARK MODE GRID
        ========================= */}

        <div
          className="absolute inset-0
            opacity-0 dark:opacity-100
            transition-opacity duration-300 ease-in-out
            motion-reduce:transition-none

            [background-image:radial-gradient(circle,#ffffff20_0.7px,transparent_0.8px),linear-gradient(#ffffff06_1px,transparent_1px),linear-gradient(90deg,#ffffff06_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]"
        />

        {/* LAVENDER AMBIENT COLOR */}

        <div
          className="absolute top-[10%] -left-[15%]
            w-[55vw] h-[55vw] max-w-[700px]
            [background-image:radial-gradient(circle,#A78BFA18,transparent_70%)]"
        />

        {/* LIME AMBIENT COLOR */}

        <div
          className="absolute bottom-0 -right-[15%]
            w-[55vw] h-[55vw] max-w-[700px]
            [background-image:radial-gradient(circle,#C6FF0012,transparent_70%)]"
        />

        {/* =========================
            FLOATING LAVENDER CIRCLES
        ========================= */}

        <motion.div
          animate={
            active
              ? {
                  x: [0, 20, 0],
                  y: [0, -15, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={loop(9)}
          className="absolute -left-[10%] bottom-[8%]
            size-[35vw] max-w-[450px]
            rounded-full border

            border-[#7043BA]/20
            dark:border-[#A78BFA]/25

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        <motion.div
          animate={
            active
              ? {
                  x: [0, -15, 0],
                  y: [0, 20, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={loop(11)}
          className="absolute -left-[6%] bottom-[8%]
            size-[35vw] max-w-[450px]
            rounded-full border

            border-[#7043BA]/20
            dark:border-[#A78BFA]/25

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        {/* =========================
            ANIMATED HAND-DRAWN STROKES
        ========================= */}

        <motion.svg
          viewBox="0 0 400 220"
          animate={
            active
              ? {
                  y: [0, -15, 0, 10, 0],
                  rotate: [-12, -8, -12, -16, -12],
                  opacity: [0.4, 0.65, 0.4],
                }
              : {
                  y: 0,
                  rotate: -12,
                  opacity: 0.4,
                }
          }
          transition={loop(8)}
          className="absolute bottom-[4%] right-[3%]
            w-[40vw] max-w-[550px]

            text-[#759900]
            dark:text-[#C6FF00]

            transition-colors duration-300
            motion-reduce:transition-none"
        >
          <path
            d="M10 170 Q60 10 130 110
              T250 160 T390 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M10 185 Q60 25 130 125
              T250 175 T390 35"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* =========================
            FLOATING CORAL STAR
        ========================= */}

        <motion.svg
          viewBox="0 0 80 80"
          animate={
            active
              ? {
                  y: [0, -18, 0, 12, 0],
                  rotate: [12, 30, 12, -8, 12],
                  scale: [1, 1.15, 1, 0.9, 1],
                  opacity: [0.7, 1, 0.7, 0.4, 0.7],
                }
              : {
                  y: 0,
                  rotate: 12,
                  scale: 1,
                  opacity: 0.7,
                }
          }
          transition={loop(6)}
          className="absolute top-[20%] right-[9%]
            w-8 sm:w-12 md:w-20

            text-[#E85D3C]
            dark:text-[#FF7959]

            transition-colors duration-300
            motion-reduce:transition-none"
        >
          <path
            d="M40 0L47 31L80 40L47 48
              L40 80L32 48L0 40L32 31Z"
            fill="currentColor"
          />
        </motion.svg>

        {/* =========================
            FLOATING HAND-DRAWN CROSS
        ========================= */}

        <motion.svg
          viewBox="0 0 50 50"
          animate={
            active
              ? {
                  y: [0, -12, 0, 8, 0],
                  rotate: [-12, 15, -12, -30, -12],
                  scale: [1, 1.15, 1],
                  opacity: [0.6, 1, 0.6],
                }
              : {
                  y: 0,
                  rotate: -12,
                  scale: 1,
                  opacity: 0.6,
                }
          }
          transition={loop(5, 0.5)}
          className="absolute top-[24%] left-[9%]
            w-5 sm:w-7 md:w-10

            text-[#7043BA]
            dark:text-[#A78BFA]

            transition-colors duration-300
            motion-reduce:transition-none"
        >
          <path
            d="M5 5L45 45M45 5L5 45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* =========================
            FLOATING OUTLINED DIAMOND
        ========================= */}

        <motion.div
          animate={
            active
              ? {
                  y: [0, -15, 0, 10, 0],
                  rotate: [45, 65, 45, 25, 45],
                  scale: [1, 1.15, 1],
                  opacity: [0.4, 1, 0.4],
                }
              : {
                  y: 0,
                  rotate: 45,
                  scale: 1,
                  opacity: 0.5,
                }
          }
          transition={loop(7)}
          className="absolute bottom-[18%] left-[30%]
            size-5 sm:size-8 md:size-12 border

            border-[#759900]/50
            dark:border-[#C6FF00]/50

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        {/* =========================
            FLOATING ARTISTIC DOTS
        ========================= */}

        {dots.map((dot, index) => (
          <motion.div
            key={dot.position}
            animate={
              active
                ? {
                    y: [0, -12, 0, 8, 0],
                    scale: [1, 1.5, 1, 0.7, 1],
                    opacity: [0.4, 1, 0.4],
                  }
                : {
                    y: 0,
                    scale: 1,
                    opacity: 0.5,
                  }
            }
            transition={loop(
              4 + index,
              index * 0.6
            )}
            className={`absolute rounded-full
              transition-colors duration-300
              motion-reduce:transition-none
              ${dot.position}
              ${dot.color}
              ${dot.size}`}
          />
        ))}

        {/* =========================
            TWINKLING BACKGROUND SPARKLES
        ========================= */}

        {sparkles.map((sparkle, index) => (
          <Sparkle
            key={sparkle.position}
            active={active}
            duration={2.5 + index * 0.3}
            delay={index * 0.7}
            className={`${sparkle.position}
              ${sparkle.color}
              ${sparkle.size}`}
          />
        ))}

        {/* =========================
            LIGHT MODE BOTTOM FADE
        ========================= */}

      <div
  className="absolute inset-x-0 bottom-0 h-32
    bg-linear-to-t from-[#F0EEE9] to-transparent
    opacity-100 dark:opacity-0
    transition-opacity duration-300
    motion-reduce:transition-none"
/>

        {/* =========================
            DARK MODE BOTTOM FADE
        ========================= */}

        <div
          className="absolute inset-x-0 bottom-0 h-32
            bg-linear-to-t from-black to-transparent

            opacity-0 dark:opacity-100
            transition-opacity duration-300
            motion-reduce:transition-none"
        />
      </div>

      {/* =========================
          ORIGINAL INTRO CONTENT
      ========================= */}

      <div
        className="relative w-full
          pt-32 sm:pt-36 md:pt-44
          pb-14 sm:pb-20"
      >
        {/* WELCOME HEADING */}

        <div className="w-full mb-12 sm:mb-16 md:mb-20">
          <WelcomeText />
        </div>

        {/* =========================
            PROFESSIONAL DETAILS
        ========================= */}

        <div className="w-full px-5 sm:px-8 md:px-12">
          <div
            className="max-w-[1450px] mx-auto
              flex flex-wrap justify-center items-center
              gap-x-5 sm:gap-x-8 md:gap-x-12
              gap-y-5"
          >
            {details.map((item, index) => (
              <div
                key={item.label}
                className="home-top-reveal
                  flex items-center gap-2.5

                  text-neutral-600
                  hover:text-black

                  dark:text-white/60
                  dark:hover:text-white

                  transition-colors duration-300
                  motion-reduce:transition-none"
                style={{
                  animationDelay: `${300 + index * 130}ms`,
                }}
              >
                {/* =========================
                    CONTINUOUS ANIMATED ICON
                ========================= */}

                <motion.span
                  aria-hidden="true"
                  animate={
                    active
                      ? {
                          y: [0, -4, 0, 3, 0],
                          rotate: [0, -12, 0, 12, 0],
                          scale: [1, 1.12, 1, 1.08, 1],
                        }
                      : {
                          y: 0,
                          rotate: 0,
                          scale: 1,
                        }
                  }
                  transition={loop(4, index * 0.5)}
                  className="relative inline-flex
                    items-center justify-center shrink-0

                    text-[#7043BA]
                    dark:text-[#A78BFA]

                    transition-colors duration-300
                    motion-reduce:transition-none"
                >
                  {/* ORIGINAL ICON */}

                  {item.icon}

                  {/* TOP RIGHT SPARKLE */}

                  <Sparkle
                    active={active}
                    duration={1.8}
                    delay={index * 0.4}
                    repeatDelay={0.8}
                    className="-top-2 -right-2 size-2.5
                      text-[#759900]
                      dark:text-[#C6FF00]"
                  />

                  {/* BOTTOM LEFT SPARKLE */}

                  <Sparkle
                    active={active}
                    duration={1.5}
                    delay={index * 0.4 + 0.8}
                    repeatDelay={1}
                    className="-bottom-1.5 -left-1.5 size-1.5
                      text-[#7043BA]
                      dark:text-[#A78BFA]"
                  />
                </motion.span>

                {/* ORIGINAL PROFESSIONAL TEXT */}

                <span
                  className="text-[9px] sm:text-[10px]
                    md:text-xs tracking-[0.13em]
                    font-medium whitespace-nowrap
                    font-[family-name:var(--font-body)]"
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeTop;

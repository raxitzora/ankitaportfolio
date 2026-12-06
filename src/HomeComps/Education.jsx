
"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
} from "motion/react";

// ===============================
// EDUCATION DATA
// ===============================

const education = [
  {
    id: "01",
    year: "2026 — 2028",
    degree: "M.Sc.IT",
    course: "JG UNIVERSITY",
    status: "CURRENTLY PURSUING",
    description:
      "Exploring animation, visual effects, motion design and digital storytelling through creative technology.",
    color: "#C6FF00",
    lightColor: "#526900",
    current: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="size-12 sm:size-16 md:size-24"
      >
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" />
        <path d="M20 2V6M18 4H22" />
      </svg>
    ),
  },
  {
    id: "02",
    year: "2023 — 2026",
    degree: "B.Sc.",
    course: "CCSIT College",
    status: "GRADUATED",
    description:
      "Completed my undergraduate studies with an academic achievement of 8+ CGPA.",
    cgpa: "8+",
    color: "#A78BFA",
    lightColor: "#7043BA",
    current: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="size-12 sm:size-16 md:size-24"
      >
        <path d="M2 9L12 4L22 9L12 14L2 9Z" />
        <path d="M6 11V17C9 21 15 21 18 17V11" />
        <path d="M22 9V16" />
      </svg>
    ),
  },
];

// ===============================
// BACKGROUND SPARKLES
// ===============================

const sparkles = [
  "top-[25%] left-[8%] text-[#759900] dark:text-[#C6FF00]",
  "top-[45%] right-[5%] text-[#7043BA] dark:text-[#A78BFA]",
  "bottom-[15%] right-[12%] text-[#E85D3C] dark:text-[#FF7959]",
];

// ===============================
// EDUCATION COMPONENT
// ===============================

const Education = () => {
  const sectionRef = useRef(null);

  const reduceMotion = useReducedMotion();

  const isInView = useInView(sectionRef);

  const active = isInView && !reduceMotion;

  // Stop continuous animations outside the viewport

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
      ref={sectionRef}
      id="education"
      className="scroll-mt-24 relative isolate w-full min-h-svh
        overflow-hidden

        bg-[#F0EEE9] text-[#242424]
        dark:bg-black dark:text-white

        px-5 sm:px-8 md:px-12 lg:px-20
        pt-32 sm:pt-36 md:pt-44
        pb-24 md:pb-36

        transition-colors duration-300 ease-in-out
        motion-reduce:transition-none"
    >
      {/* =========================
          CREATIVE BACKGROUND
      ========================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          pointer-events-none overflow-hidden"
      >
        {/* LIGHT MODE GRID */}

        <div
          className="absolute inset-0

            opacity-100 dark:opacity-0

            [background-image:radial-gradient(circle,#00000018_0.7px,transparent_0.8px),linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]

            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        {/* DARK MODE GRID */}

        <div
          className="absolute inset-0

            opacity-0 dark:opacity-100

            [background-image:radial-gradient(circle,#ffffff18_0.7px,transparent_0.8px),linear-gradient(#ffffff05_1px,transparent_1px),linear-gradient(90deg,#ffffff05_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]

            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        {/* AMBIENT LAVENDER */}

        <div
          className="absolute top-[10%] -left-[20%]
            size-[60vw] max-w-[800px]

            [background-image:radial-gradient(circle,#A78BFA15,transparent_70%)]"
        />

        {/* AMBIENT LIME */}

        <div
          className="absolute bottom-[5%] -right-[20%]
            size-[60vw] max-w-[800px]

            [background-image:radial-gradient(circle,#C6FF0010,transparent_70%)]"
        />

        {/* =========================
            FLOATING ARTISTIC STAR
        ========================= */}

        <motion.svg
          viewBox="0 0 80 80"
          animate={
            active
              ? {
                  y: [0, -15, 0],
                  rotate: [0, 25, 0],
                  opacity: [0.4, 0.8, 0.4],
                }
              : {
                  y: 0,
                  rotate: 0,
                  opacity: 0.5,
                }
          }
          transition={loop(6)}
          className="absolute top-[12%] right-[8%]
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
            FLOATING CIRCLE
        ========================= */}

        <motion.div
          animate={
            active
              ? {
                  x: [0, 20, 0],
                  y: [0, -20, 0],
                }
              : {
                  x: 0,
                  y: 0,
                }
          }
          transition={loop(10)}
          className="absolute bottom-[10%] -left-[12%]
            size-[35vw] max-w-[450px]
            rounded-full border

            border-[#7043BA]/20
            dark:border-[#A78BFA]/20

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        {/* =========================
            ANIMATED SMALL SPARKLES
        ========================= */}

        {sparkles.map((position, index) => (
          <motion.svg
            key={position}
            viewBox="0 0 20 20"
            animate={
              active
                ? {
                    opacity: [0.2, 1, 0.2],
                    scale: [0.6, 1.3, 0.6],
                    rotate: [0, 90, 180],
                  }
                : {
                    opacity: 0.4,
                    scale: 1,
                    rotate: 0,
                  }
            }
            transition={loop(
              3 + index,
              index * 0.6
            )}
            className={`absolute size-3 md:size-5
              transition-colors duration-300
              motion-reduce:transition-none
              ${position}`}
          >
            <path
              d="M10 0L12 8L20 10L12 12
                L10 20L8 12L0 10L8 8Z"
              fill="currentColor"
            />
          </motion.svg>
        ))}

        {/* LIGHT MODE BOTTOM FADE */}

        <div
          className="absolute inset-x-0 bottom-0 h-32
            bg-linear-to-t
            from-[#F0EEE9] to-transparent

            opacity-100 dark:opacity-0

            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        {/* DARK MODE BOTTOM FADE */}

        <div
          className="absolute inset-x-0 bottom-0 h-32
            bg-linear-to-t
            from-black to-transparent

            opacity-0 dark:opacity-100

            transition-opacity duration-300
            motion-reduce:transition-none"
        />
      </div>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <div className="relative max-w-[1500px] mx-auto">

        {/* =========================
            EDITORIAL LABEL
        ========================= */}

        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="flex items-center justify-between
            mb-8 md:mb-12"
        >
          <span
            className="flex items-center gap-2
              text-[9px] sm:text-xs uppercase
              tracking-[0.2em]

              text-[#625F59]
              dark:text-white/50

              transition-colors duration-300
              motion-reduce:transition-none"
          >
            <span
              className="size-2 rounded-full

                bg-[#759900]
                dark:bg-[#C6FF00]

                transition-colors duration-300
                motion-reduce:transition-none"
            />

            The Creative Journey
          </span>

          <span
            className="text-[9px] sm:text-xs
              uppercase tracking-[0.2em]

              text-[#625F59]
              dark:text-white/40

              transition-colors duration-300
              motion-reduce:transition-none"
          >
            2023 — 2028
          </span>
        </motion.div>

        {/* =========================
            EDUCATION HEADING
        ========================= */}

        <motion.h1
          aria-label="Education"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion
                  ? 0
                  : 0.08,
              },
            },
          }}
          className="flex justify-center
            whitespace-nowrap uppercase

            text-[clamp(2rem,13.5vw,13rem)]

            font-bold leading-[0.9]
            tracking-[-0.085em]
            font-[family-name:var(--font-display)]"
        >
          {Array.from("EDUCATION.").map(
            (letter, index) => (
              <motion.span
                key={index}
                aria-hidden="true"
                variants={{
                  hidden: {
                    opacity: 0,
                    y: index % 2 === 0 ? 70 : -70,
                    rotate: index % 2 === 0 ? -8 : 8,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: reduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 110,
                          damping: 18,
                        },
                  },
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -10,
                        rotate: -4,
                      }
                }
                data-cursor-color="#A78BFA"
                className={`inline-block

                  hover:text-[#7043BA]
                  dark:hover:text-[#A78BFA]

                  transition-colors duration-300
                  motion-reduce:transition-none

                  ${
                    letter === "."
                      ? "text-[#C84E32] dark:text-[#FF7959]"
                      : "text-[#242424] dark:text-[#F5F0E8]"
                  }`}
              >
                {letter}
              </motion.span>
            )
          )}
        </motion.h1>

        {/* =========================
            HAND-DRAWN UNDERLINE
        ========================= */}

        <svg
          viewBox="0 0 400 50"
          fill="none"
          aria-hidden="true"
          className="ml-auto w-[40%] max-w-[500px]
            pointer-events-none

            text-[#7043BA]
            dark:text-[#A78BFA]

            transition-colors duration-300
            motion-reduce:transition-none"
        >
          <motion.path
            d="M5 32Q170 -5 390 15Q200 20 65 45"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            initial={
              reduceMotion ? false : { pathLength: 0 }
            }
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              delay: reduceMotion ? 0 : 0.5,
            }}
          />
        </svg>

        {/* =========================
            INTRODUCTION
        ========================= */}

        <motion.p
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="max-w-xl mx-auto text-center
            text-sm sm:text-base md:text-lg
            leading-relaxed mt-8 md:mt-12

            text-[#625F59]
            dark:text-white/60

            transition-colors duration-300
            motion-reduce:transition-none

            font-[family-name:var(--font-body)]"
        >
          A journey of learning, experimenting and evolving
          through creativity, design and technology.
        </motion.p>

        {/* =========================
            ACADEMIC TIMELINE
        ========================= */}

        <div
          className="relative max-w-[1200px] mx-auto
            mt-20 sm:mt-24 md:mt-36"
        >
          {/* VERTICAL TIMELINE */}

          <motion.div
            aria-hidden="true"
            initial={
              reduceMotion ? false : { scaleY: 0 }
            }
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              ease: "easeInOut",
            }}
            className="absolute left-[5px] top-2 bottom-2
              w-px origin-top"
          >
            {/* LIGHT TIMELINE */}

            <span
              className="absolute inset-0
                bg-linear-to-b
                from-[#759900]
                via-[#7043BA]
                to-[#7043BA]/10

                opacity-100 dark:opacity-0

                transition-opacity duration-300
                motion-reduce:transition-none"
            />

            {/* DARK TIMELINE */}

            <span
              className="absolute inset-0
                bg-linear-to-b
                from-[#C6FF00]
                via-[#A78BFA]
                to-[#A78BFA]/10

                opacity-0 dark:opacity-100

                transition-opacity duration-300
                motion-reduce:transition-none"
            />
          </motion.div>

          {/* =========================
              EDUCATION ITEMS
          ========================= */}

          <div className="flex flex-col gap-12 md:gap-20">
            {education.map((item) => (
              <motion.article
                key={item.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 40 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  "--accent-light": item.lightColor,
                  "--accent-dark": item.color,
                }}
                className="group relative pl-7
                  sm:pl-12 md:pl-20

                  [--accent:var(--accent-light)]
                  dark:[--accent:var(--accent-dark)]"
              >
                {/* =========================
                    TIMELINE POINT
                ========================= */}

                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2
                    size-3 rounded-full

                    bg-[var(--accent)]
                    ring-4 ring-[var(--accent)]/10

                    transition-[background-color,box-shadow]
                    duration-300
                    motion-reduce:transition-none"
                />

                {/* =========================
                    EDUCATION CONTENT
                ========================= */}

                <div
                  className="relative border-b
                    pb-10 md:pb-16

                    border-[#D5D1C8]
                    dark:border-white/15

                    transition-colors duration-300
                    motion-reduce:transition-none"
                >
                  {/* YEAR AND STATUS */}

                  <div
                    className="flex flex-wrap
                      items-center justify-between
                      gap-4 mb-6 md:mb-10"
                  >
                    <span
                      className="text-[10px] sm:text-xs
                        md:text-sm font-medium
                        tracking-[0.2em]

                        text-[var(--accent)]

                        transition-colors duration-300
                        motion-reduce:transition-none"
                    >
                      {item.year}
                    </span>

                    <span
                      className="flex items-center gap-2
                        text-[8px] sm:text-[10px]
                        tracking-[0.15em]

                        text-[#625F59]
                        dark:text-white/60

                        transition-colors duration-300
                        motion-reduce:transition-none"
                    >
                      <span className="relative flex size-2">
                        {item.current && active && (
                          <span
                            className="absolute inset-0
                              rounded-full

                              bg-[var(--accent)]
                              motion-safe:animate-ping
                              opacity-60"
                          />
                        )}

                        <span
                          className="relative size-2
                            rounded-full
                            bg-[var(--accent)]

                            transition-colors duration-300
                            motion-reduce:transition-none"
                        />
                      </span>

                      {item.status}
                    </span>
                  </div>

                  {/* =========================
                      DEGREE AND ANIMATED ICON
                  ========================= */}

                  <div
                    className="flex items-center
                      justify-between gap-4"
                  >
                    <motion.h2
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { x: 8 }
                      }
                      data-cursor-color={item.color}
                      className="text-[clamp(2.75rem,10vw,9rem)]
                        leading-none font-bold
                        tracking-[-0.075em]

                        text-[#242424]
                        dark:text-[#F5F0E8]

                        hover:text-[var(--accent)]
                        dark:hover:text-[var(--accent)]

                        font-[family-name:var(--font-display)]

                        transition-colors duration-300
                        motion-reduce:transition-none"
                    >
                      {item.degree}
                    </motion.h2>

                    {/* ANIMATED EDUCATION ICON */}

                    <motion.div
                      aria-hidden="true"
                      animate={
                        active
                          ? {
                              y: [0, -8, 0, 5, 0],
                              rotate: [0, -8, 0, 8, 0],
                              opacity: [0.6, 1, 0.6],
                            }
                          : {
                              y: 0,
                              rotate: 0,
                              opacity: 1,
                            }
                      }
                      transition={loop(5)}
                      className="relative shrink-0

                        text-[var(--accent)]

                        transition-colors duration-300
                        motion-reduce:transition-none"
                    >
                      {item.icon}

                      {/* ICON SPARKLE */}

                      <motion.span
                        animate={
                          active
                            ? {
                                scale: [0.3, 1.3, 0.3],
                                opacity: [0, 1, 0],
                              }
                            : {
                                scale: 1,
                                opacity: 0.5,
                              }
                        }
                        transition={loop(2.5)}
                        className="absolute -top-2 -right-2
                          text-lg md:text-2xl"
                      >
                        ✦
                      </motion.span>
                    </motion.div>
                  </div>

                  {/* =========================
                      COURSE OR COLLEGE
                  ========================= */}

                  <h3
                    className="mt-4 md:mt-6
                      text-xl sm:text-2xl md:text-4xl
                      font-medium tracking-tight

                      text-[var(--accent)]

                      transition-colors duration-300
                      motion-reduce:transition-none

                      font-[family-name:var(--font-display)]"
                  >
                    {item.course}
                  </h3>

                  {/* =========================
                      DESCRIPTION
                  ========================= */}

                  <p
                    className="max-w-xl mt-4 md:mt-6
                      text-sm sm:text-base md:text-lg
                      leading-relaxed

                      text-[#625F59]
                      dark:text-white/50

                      transition-colors duration-300
                      motion-reduce:transition-none

                      font-[family-name:var(--font-body)]"
                  >
                    {item.description}
                  </p>

                  {/* =========================
                      CGPA HIGHLIGHT
                  ========================= */}

                  {item.cgpa && (
                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              scale: 0.8,
                            }
                      }
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.6,
                        delay: reduceMotion ? 0 : 0.3,
                      }}
                      className="inline-flex items-end
                        gap-3 mt-8"
                    >
                      <span
                        data-cursor-color="#7043BA"
                        className="relative isolate
                          text-5xl sm:text-6xl md:text-7xl
                          font-bold leading-none
                          tracking-[-0.07em]

                          text-[#242424]
                          dark:text-black

                          px-3 py-1

                          transition-colors duration-300
                          motion-reduce:transition-none

                          font-[family-name:var(--font-display)]"
                      >
                        {/* ARTISTIC PAPER CUTOUT */}

                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10
                            -rotate-3

                            bg-[#C9DB85]
                            dark:bg-[#C6FF00]

                            [clip-path:polygon(0_5%,100%_0,98%_95%,2%_100%)]

                            transition-colors duration-300
                            motion-reduce:transition-none"
                        />

                        {item.cgpa}
                      </span>

                      <span
                        className="text-xs sm:text-sm
                          tracking-[0.2em] mb-1

                          text-[#625F59]
                          dark:text-white/60

                          transition-colors duration-300
                          motion-reduce:transition-none"
                      >
                        CGPA
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* ORIGINAL BOTTOM SPACING */}

        <div
          aria-hidden="true"
          className="mt-20 md:mt-28"
        />
      </div>
    </section>
  );
};

export default Education;

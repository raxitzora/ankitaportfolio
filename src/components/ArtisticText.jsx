
"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const ArtisticText = ({ text = "WORK." }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative isolate w-full
        py-10 sm:py-14 md:py-20
        overflow-hidden

        text-[#242424]
        dark:text-[#F5F0E8]

        transition-colors duration-300
        motion-reduce:transition-none"
    >
      {/* =========================
          LIGHT MODE BACKGROUND TEXTURE
      ========================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          pointer-events-none

          opacity-100 dark:opacity-0

          [background-image:radial-gradient(circle,#00000018_0.7px,transparent_0.8px)]
          [background-size:14px_14px]
          [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]

          transition-opacity duration-300
          motion-reduce:transition-none"
      />

      {/* =========================
          DARK MODE BACKGROUND TEXTURE
      ========================= */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          pointer-events-none

          opacity-0 dark:opacity-100

          [background-image:radial-gradient(circle,#ffffff18_0.7px,transparent_0.8px)]
          [background-size:14px_14px]
          [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]

          transition-opacity duration-300
          motion-reduce:transition-none"
      />

      {/* =========================
          TOP EDITORIAL LABELS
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
          px-2 sm:px-5 md:px-8
          mb-8 md:mb-12

          text-[#625F59]
          dark:text-white/50

          transition-colors duration-300
          motion-reduce:transition-none"
      >
        <span
          className="flex items-center gap-2
            text-[8px] sm:text-[10px] md:text-xs
            tracking-[0.2em] uppercase"
        >
          <span
            className="size-1.5 rounded-full

              bg-[#7043BA]
              dark:bg-[#A78BFA]

              transition-colors duration-300
              motion-reduce:transition-none"
          />

          01 / Selected Projects
        </span>

        <span
          className="text-[8px] sm:text-[10px] md:text-xs
            tracking-[0.2em] uppercase"
        >
          Creative Portfolio
        </span>
      </motion.div>

      {/* =========================
          MAIN HEADING
      ========================= */}

      <motion.h2
        aria-label={text}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduceMotion ? 0 : 0.12,
            },
          },
        }}
        className="relative flex items-center justify-center
          whitespace-nowrap uppercase
          font-bold leading-[0.9]
          tracking-[-0.095em]
          text-[clamp(3.5rem,24vw,26rem)]
          font-[family-name:var(--font-display)]"
      >
        {Array.from(text).map((letter, index) => {
          const isO = letter.toUpperCase() === "O";
          const isDot = letter === ".";

          return (
            <motion.span
              key={index}
              aria-hidden="true"
              variants={{
                hidden: {
                  opacity: 0,
                  y: index % 2 === 0 ? 100 : -100,
                  rotate: index % 2 === 0 ? -10 : 10,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                  transition: reduceMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 100,
                        damping: 18,
                        mass: 0.8,
                      },
                },
              }}
              className="relative inline-block shrink-0"
            >
              {/* =========================
                  OFFSET OUTLINE
              ========================= */}

              {!isO && (
                <span
                  className="absolute inset-0
                    translate-x-[0.035em]
                    translate-y-[0.035em]
                    text-transparent

                    [-webkit-text-stroke:1px_#7043BA]
                    md:[-webkit-text-stroke:2px_#7043BA]

                    dark:[-webkit-text-stroke:1px_#A78BFA]
                    dark:md:[-webkit-text-stroke:2px_#A78BFA]

                    opacity-60 pointer-events-none

                    transition-[-webkit-text-stroke-color]
                    duration-300
                    motion-reduce:transition-none"
                >
                  {letter}
                </span>
              )}

              {/* =========================
                  CUSTOM METALLIC O
              ========================= */}

              {isO ? (
                <motion.span
                  data-cursor-color="#A78BFA"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -12,
                          rotateY: 20,
                          rotateZ: -5,
                          scale: 1.04,
                        }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : {
                          scale: 0.96,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                  }}
                  className="group relative isolate
                    inline-block
                    [perspective:800px]
                    [transform-style:preserve-3d]"
                >
                  {/* =========================
                      DIMENSIONAL DEPTH
                  ========================= */}

                  {Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={`depth-${i}`}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10

                        text-[#51318D]
                        dark:text-[#51318D]

                        pointer-events-none select-none"
                      style={{
                        transform: `translate(
                          ${(i + 1) * 0.004}em,
                          ${(i + 1) * 0.007}em
                        )`,
                      }}
                    >
                      {letter}
                    </span>
                  ))}

                  {/* =========================
                      LIGHT MODE METALLIC O
                  ========================= */}

                  <span
                    className="relative inline-block
                      text-transparent bg-clip-text

                      [background-image:linear-gradient(135deg,#51318D_0%,#7043BA_23%,#38205F_43%,#D8C9FF_48%,#A78BFA_60%,#7043BA_82%,#C84E32_100%)]

                      [background-size:200%_200%]
                      [background-position:0%_50%]

                      [-webkit-text-stroke:0.5px_#7043BA]

                      opacity-100 dark:opacity-0

                      transition-[background-position,opacity]
                      duration-300 ease-out

                      group-hover:[background-position:100%_50%]

                      motion-reduce:transition-none"
                  >
                    {letter}
                  </span>

                  {/* =========================
                      DARK MODE METALLIC O
                  ========================= */}

                  <span
                    className="absolute inset-0
                      text-transparent bg-clip-text

                      [background-image:linear-gradient(135deg,#F5F0E8_0%,#A78BFA_23%,#51318D_43%,#E9DFFF_48%,#F5F0E8_60%,#A78BFA_82%,#FF7959_100%)]

                      [background-size:200%_200%]
                      [background-position:0%_50%]

                      [-webkit-text-stroke:0.5px_#D8C9FF]

                      opacity-0 dark:opacity-100

                      transition-[background-position,opacity]
                      duration-300 ease-out

                      group-hover:[background-position:100%_50%]

                      pointer-events-none
                      motion-reduce:transition-none"
                  >
                    {letter}
                  </span>
                </motion.span>
              ) : (
                /* =========================
                    NORMAL LETTERS
                ========================= */

                <motion.span
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -15,
                          rotate: index % 2 === 0 ? -4 : 4,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 15,
                  }}
                  data-cursor-color={
                    isDot ? "#FF7959" : "#A78BFA"
                  }
                  className={`relative inline-block
                    transition-colors duration-300
                    motion-reduce:transition-none
                    ${
                      isDot
                        ? `text-[#C84E32]
                           hover:text-[#7043BA]
                           dark:text-[#FF7959]
                           dark:hover:text-[#A78BFA]`
                        : `text-[#242424]
                           hover:text-[#7043BA]
                           dark:text-[#F5F0E8]
                           dark:hover:text-[#A78BFA]`
                    }`}
                >
                  {letter}
                </motion.span>
              )}
            </motion.span>
          );
        })}
      </motion.h2>

      {/* =========================
          HAND-DRAWN UNDERLINE
      ========================= */}

      <svg
        viewBox="0 0 400 50"
        fill="none"
        aria-hidden="true"
        className="relative ml-auto
          w-[40%] max-w-[550px]
          -mt-1 sm:-mt-2 md:-mt-4
          mr-3 md:mr-8
          pointer-events-none

          text-[#7043BA]
          dark:text-[#A78BFA]

          transition-colors duration-300
          motion-reduce:transition-none"
      >
        <motion.path
          d="M5 32 Q170 -5 390 15 Q200 20 65 45"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={
            reduceMotion ? false : { pathLength: 0 }
          }
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 0.5,
            ease: "easeInOut",
          }}
        />
      </svg>

      {/* =========================
          ARTISTIC SPARKLE
      ========================= */}

      <motion.svg
        viewBox="0 0 80 80"
        aria-hidden="true"
        initial={
          reduceMotion
            ? false
            : {
                scale: 0,
                rotate: -90,
              }
        }
        whileInView={{
          scale: 1,
          rotate: 15,
        }}
        viewport={{ once: true }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 120,
                damping: 12,
                delay: 0.6,
              }
        }
        className="absolute top-[22%] right-[2%]
          w-6 sm:w-10 md:w-16

          text-[#7043BA]
          dark:text-[#A78BFA]

          pointer-events-none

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
          BOTTOM EDITORIAL DETAILS
      ========================= */}

      <motion.div
        initial={
          reduceMotion ? false : { opacity: 0 }
        }
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
        }}
        className="flex items-center justify-between
          px-2 sm:px-5 md:px-8
          mt-8 sm:mt-10 md:mt-14"
      >
        <span
          className="text-[8px] sm:text-[10px] md:text-xs
            uppercase tracking-[0.2em]

            text-[#625F59]
            dark:text-white/50

            transition-colors duration-300
            motion-reduce:transition-none"
        >
          Imagination into reality.
        </span>

        {/* =========================
            COLOR PALETTE
        ========================= */}

        <div className="flex items-center gap-1.5">
          <span
            className="size-2 sm:size-3 rounded-full

              bg-[#242424]
              dark:bg-[#F5F0E8]

              transition-colors duration-300
              motion-reduce:transition-none"
          />

          <span
            className="size-2 sm:size-3 rounded-full

              bg-[#7043BA]
              dark:bg-[#A78BFA]

              transition-colors duration-300
              motion-reduce:transition-none"
          />

          <span
            className="size-2 sm:size-3 rounded-full

              bg-[#C84E32]
              dark:bg-[#FF7959]

              transition-colors duration-300
              motion-reduce:transition-none"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ArtisticText;

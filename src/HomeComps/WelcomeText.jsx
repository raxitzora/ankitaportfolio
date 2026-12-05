
"use client";

import { useEffect, useRef } from "react";

const WelcomeText = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const animations = [];

    // ===============================
    // WORD ENTRANCE
    // ===============================

    container
      .querySelectorAll("[data-word]")
      .forEach((word, index) => {
        animations.push(
          word.animate(
            [
              {
                opacity: 0,
                transform: `translate3d(0, ${
                  index % 2 === 0 ? 65 : -65
                }px, 0) rotate(${
                  index % 2 === 0 ? -10 : 10
                }deg)`,
              },
              {
                opacity: 1,
                transform:
                  "translate3d(0, 0, 0) rotate(0deg)",
              },
            ],
            {
              duration: 1000,
              delay: 100 + index * 140,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both",
            }
          )
        );
      });

    // ===============================
    // PAPER CUTOUT
    // ===============================

    const paper = container.querySelector("[data-paper]");

    if (paper) {
      animations.push(
        paper.animate(
          [
            {
              transform: "scaleX(0) rotate(-6deg)",
            },
            {
              transform: "scaleX(1) rotate(-6deg)",
            },
          ],
          {
            duration: 750,
            delay: 450,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both",
          }
        )
      );
    }

    // ===============================
    // ARTISTIC STAR
    // ===============================

    const star = container.querySelector("[data-star]");

    if (star) {
      animations.push(
        star.animate(
          [
            {
              opacity: 0,
              transform: "scale(0) rotate(-180deg)",
            },
            {
              opacity: 1,
              transform: "scale(1.15) rotate(15deg)",
            },
            {
              opacity: 1,
              transform: "scale(1) rotate(0deg)",
            },
          ],
          {
            duration: 850,
            delay: 950,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both",
          }
        )
      );
    }

    // ===============================
    // HAND-DRAWN UNDERLINE
    // ===============================

    const underline = container.querySelector(
      "[data-underline]"
    );

    if (underline) {
      const length = underline.getTotalLength();

      animations.push(
        underline.animate(
          [
            {
              strokeDasharray: `${length}`,
              strokeDashoffset: length,
            },
            {
              strokeDasharray: `${length}`,
              strokeDashoffset: 0,
            },
          ],
          {
            duration: 900,
            delay: 1000,
            easing: "ease-out",
            fill: "both",
          }
        )
      );
    }

    // ===============================
    // DECORATIVE ELEMENTS
    // ===============================

    container
      .querySelectorAll("[data-decoration]")
      .forEach((item, index) => {
        animations.push(
          item.animate(
            [
              {
                opacity: 0,
                transform: "translateY(15px) scale(0)",
              },
              {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
            ],
            {
              duration: 650,
              delay: 1200 + index * 100,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both",
            }
          )
        );
      });

    // CLEANUP

    return () => {
      animations.forEach((animation) =>
        animation.cancel()
      );
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative isolate w-full
        px-3 sm:px-6 md:px-10
        py-5 sm:py-8 md:py-12

        text-[#242424]
        dark:text-white

        transition-colors duration-300 ease-in-out
        motion-reduce:transition-none"
    >
      {/* =========================
          MAIN TYPOGRAPHY
      ========================= */}

      <h1
        aria-label="Welcome to my portfolio"
        className="relative flex items-center justify-center
          gap-[1.5vw] sm:gap-[1.8vw]
          whitespace-nowrap uppercase font-bold
          leading-[0.95] tracking-[-0.075em]
          text-[clamp(1.25rem,6.5vw,8rem)]
          font-[family-name:var(--font-display)]"
      >
        {/* =========================
            WELCOME
        ========================= */}

        <span
          data-word
          aria-hidden="true"
          className="inline-block"
        >
          <span
            className="inline-block
              transition-transform duration-500
              hover:-rotate-3 hover:-translate-y-2
              motion-reduce:transform-none
              motion-reduce:transition-none"
          >
            WELCOME
          </span>
        </span>

        {/* =========================
            TO
        ========================= */}

        <span
          data-word
          aria-hidden="true"
          className="inline-block

            text-[#625F59]
            dark:text-white/60

            transition-colors duration-300 ease-in-out
            motion-reduce:transition-none"
        >
          TO
        </span>

        {/* =========================
            ARTISTIC PAPER CUTOUT
        ========================= */}

        <span
          data-word
          aria-hidden="true"
          className="relative isolate inline-block
            px-[0.9vw] py-[0.5vw]"
        >
          {/* THEME-AWARE PAPER */}

          <span
            data-paper
            className="absolute -z-10
              -inset-x-[0.5vw] -inset-y-[0.3vw]
              origin-left -rotate-6

              bg-[#C9DB85]
              dark:bg-[#C6FF00]

              [clip-path:polygon(0_8%,98%_0,100%_90%,3%_100%)]

              transition-colors duration-300 ease-in-out
              motion-reduce:transition-none"
          />

          {/* MY */}

          <span
            className="inline-block -rotate-6

              text-[#242424]
              dark:text-black

              transition-[color,transform,rotate]
              duration-300 ease-in-out
              hover:rotate-3
              motion-reduce:transition-none"
          >
            MY
          </span>
        </span>

        {/* =========================
            PORTFOLIO
        ========================= */}

        <span
          data-word
          aria-hidden="true"
          className="relative inline-block"
        >
          <span
            className="inline-block
              transition-transform duration-500
              hover:rotate-2 hover:-translate-y-2
              motion-reduce:transform-none
              motion-reduce:transition-none"
          >
            PORTFOLIO

            {/* CORAL PERIOD */}

            <span
              className="
                text-[#C84E32]
                dark:text-[#FF7959]

                transition-colors duration-300
                motion-reduce:transition-none"
            >
              .
            </span>
          </span>

          {/* =========================
              HAND-DRAWN UNDERLINE
          ========================= */}

          <svg
            viewBox="0 0 400 35"
            className="absolute -bottom-[1.5vw]
              left-0 w-full overflow-visible
              pointer-events-none

              text-[#7043BA]
              dark:text-[#A78BFA]

              transition-colors duration-300 ease-in-out
              motion-reduce:transition-none"
          >
            <path
              data-underline
              d="M5 23 Q140 -5 390 12 Q210 10 80 30"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>

          {/* =========================
              CORAL ARTISTIC STAR
          ========================= */}

          <svg
            data-star
            viewBox="0 0 80 80"
            className="absolute -top-[2.5vw] -right-[1.5vw]
              w-[4vw] max-w-16 min-w-3
              pointer-events-none

              text-[#E85D3C]
              dark:text-[#FF7959]

              transition-colors duration-300 ease-in-out
              motion-reduce:transition-none"
          >
            <path
              d="M40 0 L47 31 L80 40
                L47 48 L40 80 L32 48
                L0 40 L32 31 Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </h1>

      {/* =========================
          ARTISTIC COLOR PALETTE
      ========================= */}

      <div
        data-decoration
        aria-hidden="true"
        className="absolute top-0 left-[8%]
          flex items-center gap-1"
      >
        {/* OLIVE LIME */}

        <span
          className="size-1.5 sm:size-2 rounded-full

            bg-[#759900]
            dark:bg-[#C6FF00]

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        {/* LAVENDER */}

        <span
          className="size-1.5 sm:size-2 rounded-full

            bg-[#7043BA]
            dark:bg-[#A78BFA]

            transition-colors duration-300
            motion-reduce:transition-none"
        />

        {/* CORAL */}

        <span
          className="size-1.5 sm:size-2 rounded-full

            bg-[#E85D3C]
            dark:bg-[#FF7959]

            transition-colors duration-300
            motion-reduce:transition-none"
        />
      </div>

      {/* =========================
          HAND-DRAWN CROSS
      ========================= */}

      <svg
        data-decoration
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="absolute bottom-0 left-[18%]
          w-4 sm:w-6 md:w-8

          text-[#7043BA]
          dark:text-[#A78BFA]

          transition-colors duration-300 ease-in-out
          motion-reduce:transition-none"
      >
        <path
          d="M5 5L35 35M35 5L5 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {/* =========================
          CREATIVE CAPTION
      ========================= */}

      <div
        data-decoration
        className="absolute -bottom-3 right-[6%]
          text-[7px] sm:text-[9px] md:text-[11px]
          uppercase tracking-[0.2em]
          font-[family-name:var(--font-body)]

          text-[#625F59]
          dark:text-white/40

          transition-colors duration-300 ease-in-out
          motion-reduce:transition-none"
      >
        A little imagination goes a long way.
      </div>
    </div>
  );
};

export default WelcomeText;

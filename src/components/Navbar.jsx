
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

// ===============================
// NAVIGATION LINKS
// ===============================

const navLinks = [
  {
    name: "HOME",
    href: "/",
    number: "01",
    accent: "bg-[#C9DB85] dark:bg-[#C6FF00]",
    description: "The beginning",
  },
  {
    name: "WORK",
    href: "/work",
    number: "02",
    accent: "bg-[#CDB9F5] dark:bg-[#A78BFA]",
    description: "Ideas brought to life",
  },
  {
    name: "EDUCATION",
    href: "/education",
    number: "03",
    accent: "bg-[#F5AC98] dark:bg-[#FF7959]",
    description: "The creative journey",
  },
    {
    name: "Contact Me",
    href: "/contact",
    number: "04",
    accent: "bg-[#C9DB85] dark:bg-[#C6FF00]",
    description: "The network",
  },
];

// ===============================
// ANIMATED ARROW
// ===============================

const AnimatedArrow = () => (
  <span
    aria-hidden="true"
    className="relative inline-block size-5
      sm:size-6 md:size-8 overflow-hidden shrink-0"
  >
    {[0, 1].map((index) => (
      <svg
        key={index}
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute inset-0 size-full
          transition-transform duration-500
          ease-[cubic-bezier(0.16,1,0.3,1)]
          motion-reduce:transition-none
          ${
            index === 0
              ? `group-hover:translate-x-full
                 group-hover:-translate-y-full
                 group-focus-visible:translate-x-full
                 group-focus-visible:-translate-y-full`
              : `-translate-x-full translate-y-full
                 group-hover:translate-x-0
                 group-hover:translate-y-0
                 group-focus-visible:translate-x-0
                 group-focus-visible:translate-y-0
                 group-active:translate-x-1
                 group-active:-translate-y-1
                 group-active:scale-75`
          }`}
      >
        <path
          d="M5 19L19 5M5 5H19V19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ))}
  </span>
);

// ===============================
// NAVBAR COMPONENT
// ===============================

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);
  const pathname = usePathname();

  // CLOSE MENU ON ROUTE CHANGE

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // SCROLL LOCK AND ESCAPE

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen]);

  return (
    <>
      {/* =========================
          TRANSPARENT NAVBAR
      ========================= */}

      <nav
        className="fixed top-0 left-0 z-50
          w-full bg-transparent!
          backdrop-filter-none!

          text-[#242424]
          dark:text-white

          px-3 sm:px-6 md:px-10 lg:px-14
          py-3 sm:py-4 md:py-5

          transition-colors duration-300
          motion-reduce:transition-none"
      >
        <div
          className="grid
            grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
            items-center w-full"
        >
          {/* =========================
              LOGO
          ========================= */}

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Go to homepage"
            className="group relative justify-self-start
              inline-flex items-center gap-2 min-w-0"
          >
            <Image
              src="/logo.png"
              alt="Ankita Mokariya"
              width={150}
              height={60}
              priority
              className="h-7 sm:h-9 md:h-11
                w-auto max-w-full object-contain

                invert dark:invert-0

                transition-[filter,transform,translate,rotate,scale]
                duration-300

                group-hover:-rotate-3
                group-hover:scale-105

                motion-reduce:transition-none"
            />

            {/* LOGO SPARKLE */}

            <span
              aria-hidden="true"
              className="hidden sm:block text-lg

                text-[#526900]
                dark:text-[#C6FF00]

                opacity-0 scale-0 rotate-90

                transition-[opacity,transform,scale,rotate,color]
                duration-500

                group-hover:opacity-100
                group-hover:scale-100
                group-hover:rotate-0

                motion-reduce:transition-none"
            >
              ✳
            </span>
          </Link>

          {/* =========================
              CREATIVE MENU BUTTON
          ========================= */}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="fullscreen-menu"
            className={`group relative isolate
              flex items-center justify-center
              size-12 sm:size-14 md:size-[68px]
              rounded-full border overflow-hidden

              transition-[color,border-color,transform,scale]
              duration-300

              active:scale-90
              focus-visible:outline-2
              focus-visible:outline-[#7043BA]
              dark:focus-visible:outline-[#A78BFA]

              motion-reduce:transition-none

              ${
                menuOpen
                  ? `border-[#C9DB85]
                     dark:border-[#C6FF00]
                     text-black`
                  : `border-black/25
                     dark:border-white/30

                     text-[#242424]
                     dark:text-white

                     hover:border-[#C9DB85]
                     dark:hover:border-[#C6FF00]`
              }`}
          >
            {/* COLOR WATERFALL */}

            <span
              aria-hidden="true"
              className={`absolute inset-0 -z-10
                rounded-full

                bg-[#C9DB85]
                dark:bg-[#C6FF00]

                transition-[transform,translate,background-color]
                duration-500
                ease-[cubic-bezier(0.76,0,0.24,1)]

                motion-reduce:transition-none

                ${
                  menuOpen
                    ? "translate-y-0"
                    : `translate-y-full
                       group-hover:translate-y-0
                       group-focus-visible:translate-y-0`
                }`}
            />

            {/* ANIMATED MENU ICON */}

            <span
              className={`relative size-7 sm:size-8

                transition-[transform,rotate,color]
                duration-500
                motion-reduce:transition-none

                ${
                  menuOpen
                    ? "rotate-90 text-black"
                    : `rotate-0
                       group-hover:text-black
                       group-focus-visible:text-black`
                }`}
            >
              {/* TOP LINE */}

              <span
                className={`absolute top-1/2 left-0
                  h-[2px] w-full rounded-full bg-current

                  transition-transform duration-500
                  motion-reduce:transition-none

                  ${
                    menuOpen
                      ? "rotate-45"
                      : "-translate-y-[8px]"
                  }`}
              />

              {/* MIDDLE LINE */}

              <span
                className={`absolute top-1/2 left-0
                  h-[2px] rounded-full bg-current

                  transition-[width,opacity]
                  duration-300
                  motion-reduce:transition-none

                  ${
                    menuOpen
                      ? "w-0 opacity-0"
                      : "w-1/2 group-hover:w-full"
                  }`}
              />

              {/* BOTTOM LINE */}

              <span
                className={`absolute top-1/2 left-0
                  h-[2px] rounded-full bg-current

                  transition-[width,transform,translate,rotate]
                  duration-500
                  motion-reduce:transition-none

                  ${
                    menuOpen
                      ? "w-full -rotate-45"
                      : `w-3/4 translate-y-[8px]
                         group-hover:w-full`
                  }`}
              />
            </span>
          </button>

          {/* =========================
              RIGHT SIDE ACTIONS
          ========================= */}

          <div
            className="flex items-center justify-end
              justify-self-end
              gap-1.5 sm:gap-3 md:gap-4"
          >
            {/* THEME TOGGLE */}

            <ThemeToggle />

            {/* =========================
                CONTACT BUTTON
            ========================= */}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              aria-label="Contact me"
              className="group relative isolate
                overflow-hidden shrink-0
                inline-flex items-center justify-center
                gap-2 sm:gap-3

                size-9 sm:size-auto
                rounded-full border

                border-black/30
                dark:border-white/40

                sm:px-5 sm:py-3
                md:px-7 md:py-4

                text-[9px] sm:text-xs md:text-sm
                font-medium uppercase tracking-wider
                whitespace-nowrap

                transition-[color,border-color,transform,scale]
                duration-300

                hover:border-[#C9DB85]
                dark:hover:border-[#C6FF00]

                hover:text-black
                dark:hover:text-black

                focus-visible:text-black
                dark:focus-visible:text-black

                focus-visible:outline-2
                focus-visible:outline-[#7043BA]
                dark:focus-visible:outline-[#A78BFA]

                active:scale-95

                motion-reduce:transition-none"
            >
              {/* WATERFALL FILL */}

              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10

                  bg-[#C9DB85]
                  dark:bg-[#C6FF00]

                  -translate-x-full
                  group-hover:translate-x-0
                  group-focus-visible:translate-x-0

                  transition-[transform,translate,background-color]
                  duration-500
                  ease-[cubic-bezier(0.76,0,0.24,1)]

                  motion-reduce:transition-none"
              />

              {/* DESKTOP CONTACT TEXT */}

              <span className="hidden sm:inline">
                Contact Me
              </span>

              {/* MOBILE CONTACT ICON */}

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4 sm:hidden"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                />

                <path d="m3 7 9 6 9-6" />
              </svg>

              {/* DESKTOP ANIMATED ARROW */}

              <span className="hidden sm:inline-flex">
                <AnimatedArrow />
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* =========================
          FULLSCREEN MOTION MENU
      ========================= */}

      <div
        id="fullscreen-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        data-lenis-prevent
        className={`fixed inset-0 z-40
          overflow-y-auto overscroll-contain

          bg-[#F0EEE9] text-[#242424]
          dark:bg-black dark:text-white

          transition-[transform,translate,opacity,visibility,background-color,color]

          [transition-duration:700ms,700ms,700ms,700ms,300ms,300ms]

          ease-[cubic-bezier(0.76,0,0.24,1)]
          motion-reduce:transition-none

          ${
            menuOpen
              ? "translate-y-0 opacity-100 visible"
              : `-translate-y-full opacity-0
                 invisible pointer-events-none`
          }`}
      >
        {/* =========================
            CREATIVE BACKGROUND
        ========================= */}

        <div
          aria-hidden="true"
          className="absolute inset-0
            pointer-events-none overflow-hidden"
        >
          {/* LIGHT MODE DOTS AND GRID */}

          <div
            className="absolute inset-0

              opacity-100 dark:opacity-0

              [background-image:radial-gradient(circle,#00000018_0.7px,transparent_0.8px),linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)]

              [background-size:14px_14px,100px_100px,100px_100px]

              transition-opacity duration-300
              motion-reduce:transition-none"
          />

          {/* DARK MODE DOTS AND GRID */}

          <div
            className="absolute inset-0

              opacity-0 dark:opacity-100

              [background-image:radial-gradient(circle,#ffffff20_0.7px,transparent_0.8px),linear-gradient(#ffffff06_1px,transparent_1px),linear-gradient(90deg,#ffffff06_1px,transparent_1px)]

              [background-size:14px_14px,100px_100px,100px_100px]

              transition-opacity duration-300
              motion-reduce:transition-none"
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

          {/* LARGE OUTLINE CIRCLE */}

          <div
            className={`absolute -right-40 -bottom-40
              size-[400px] md:size-[650px]
              rounded-full border

              border-[#7043BA]/15
              dark:border-white/10

              transition-[transform,scale,border-color]
              duration-700
              motion-reduce:transition-none

              ${
                menuOpen
                  ? "scale-100"
                  : "scale-50"
              }`}
          />

          {/* DECORATIVE PURPLE STAR */}

          <svg
            viewBox="0 0 80 80"
            className={`absolute top-[19%] right-[8%]
              w-10 sm:w-16 md:w-24

              text-[#7043BA]
              dark:text-[#A78BFA]

              transition-[transform,rotate,scale,opacity,color]
              duration-700
              ease-[cubic-bezier(0.16,1,0.3,1)]
              motion-reduce:transition-none

              ${
                menuOpen
                  ? "scale-100 rotate-12 opacity-100"
                  : "scale-0 -rotate-90 opacity-0"
              }`}
          >
            <path
              d="M40 0L47 31L80 40L47 48
                L40 80L32 48L0 40L32 31Z"
              fill="currentColor"
            />
          </svg>

          {/* HAND-DRAWN CIRCLE */}

          <svg
            viewBox="0 0 120 80"
            className={`absolute bottom-[8%] left-[5%]
              w-16 sm:w-24 md:w-32

              text-[#526900]
              dark:text-[#C6FF00]

              transition-[transform,scale,opacity,color]
              duration-700
              motion-reduce:transition-none

              ${
                menuOpen
                  ? "opacity-60 scale-100"
                  : "opacity-0 scale-0"
              }`}
          >
            <path
              d="M105 25C85 -5 10 0 8 40
                S100 90 111 43
                S50 -5 20 25"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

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
            MENU CONTENT
        ========================= */}

        <div
          className="relative min-h-full
            flex flex-col justify-center
            max-w-[1250px] mx-auto
            px-5 sm:px-10 md:px-16
            pt-32 pb-16 md:pt-36 md:pb-20"
        >
          {/* MENU HEADER */}

          <div
            className={`flex items-center justify-between
              mb-8 sm:mb-12

              transition-[transform,translate,opacity]
              duration-700
              motion-reduce:transition-none

              ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
          >
            <span
              className="flex items-center gap-2
                text-[9px] sm:text-xs
                tracking-[0.25em] uppercase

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

              Explore the studio
            </span>

            <span
              className="text-[9px] sm:text-xs
                tracking-widest

                text-[#625F59]
                dark:text-white/40

                transition-colors duration-300
                motion-reduce:transition-none"
            >
              MENU / 03
            </span>
          </div>

          {/* =========================
              NAVIGATION LINKS
          ========================= */}

          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <div
                key={link.name}
                className="overflow-hidden border-b

                  border-[#D5D1C8]
                  dark:border-white/15

                  transition-colors duration-300
                  motion-reduce:transition-none"
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    pathname === link.href
                      ? "page"
                      : undefined
                  }
                  className={`group relative isolate
                    flex items-center justify-between
                    gap-3
                    px-2 sm:px-4 md:px-6
                    py-5 sm:py-7 md:py-8

                    transition-[transform,translate,scale,opacity,color]
                    duration-500
                    ease-[cubic-bezier(0.16,1,0.3,1)]

                    hover:text-black
                    dark:hover:text-black

                    focus-visible:text-black
                    dark:focus-visible:text-black

                    active:scale-[0.98]

                    motion-reduce:transition-none

                    ${
                      menuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0"
                    }`}
                  style={{
                    transitionDelay: menuOpen
                      ? `${150 + index * 100}ms, ${150 + index * 100}ms, 0ms, ${150 + index * 100}ms, 0ms`
                      : "0ms",
                  }}
                >
                  {/* ARTISTIC PAPER CUTOUT */}

                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 inset-y-2
                      -z-10 origin-left scale-x-0
                      -rotate-1

                      ${link.accent}

                      [clip-path:polygon(0_5%,99%_0,100%_92%,1%_100%)]

                      transition-[transform,scale,rotate,background-color]
                      duration-500
                      ease-[cubic-bezier(0.16,1,0.3,1)]

                      group-hover:scale-x-100
                      group-focus-visible:scale-x-100
                      group-active:rotate-0

                      motion-reduce:transition-none`}
                  />

                  {/* NUMBER AND TITLE */}

                  <div
                    className="flex items-center
                      gap-3 sm:gap-6 md:gap-10 min-w-0"
                  >
                    <span
                      className="text-[10px] sm:text-xs
                        font-mono

                        text-[#625F59]
                        dark:text-white/40

                        transition-colors duration-300

                        group-hover:text-black/60
                        dark:group-hover:text-black/60

                        group-focus-visible:text-black/60
                        dark:group-focus-visible:text-black/60

                        motion-reduce:transition-none"
                    >
                      /{link.number}
                    </span>

                    <span
                      className="inline-block
                        text-[clamp(2rem,7vw,6.5rem)]
                        font-bold uppercase
                        leading-none tracking-[-0.07em]

                        font-[family-name:var(--font-display)]

                        transition-transform duration-500

                        group-hover:translate-x-2
                        group-hover:-rotate-2
                        md:group-hover:translate-x-5

                        motion-reduce:transition-none"
                    >
                      {link.name}
                    </span>
                  </div>

                  {/* DESCRIPTION AND ARROW */}

                  <div
                    className="flex items-center
                      gap-5 md:gap-10 shrink-0"
                  >
                    <span
                      className="hidden lg:block
                        text-xs uppercase tracking-wider

                        text-[#625F59]
                        dark:text-white/40

                        transition-colors duration-300

                        group-hover:text-black/60
                        dark:group-hover:text-black/60

                        group-focus-visible:text-black/60
                        dark:group-focus-visible:text-black/60

                        motion-reduce:transition-none"
                    >
                      {link.description}
                    </span>

                    <AnimatedArrow />
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* =========================
              CREATIVE MENU FOOTER
          ========================= */}

          <div
            className={`mt-10 sm:mt-14 md:mt-16
              flex flex-col sm:flex-row
              items-start sm:items-center
              justify-between gap-6

              transition-[transform,translate,opacity]
              duration-700 delay-300

              motion-reduce:transition-none

              ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
          >
            <div className="flex flex-col gap-2">
              <span
                className="text-[9px] sm:text-xs
                  tracking-[0.2em] uppercase

                  text-[#625F59]
                  dark:text-white/40

                  transition-colors duration-300
                  motion-reduce:transition-none"
              >
                Design. Create. Innovate.
              </span>

              <span
                className="text-xl sm:text-2xl italic

                  font-[family-name:var(--font-accent)]

                  text-[#526900]
                  dark:text-[#C6FF00]

                  transition-colors duration-300
                  motion-reduce:transition-none"
              >
                Made with imagination.
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {/* COLOR PALETTE */}

              <div className="flex items-center gap-1.5">
                <span
                  className="size-3 rounded-full

                    bg-[#C9DB85]
                    dark:bg-[#C6FF00]

                    transition-colors duration-300
                    motion-reduce:transition-none"
                />

                <span
                  className="size-3 rounded-full

                    bg-[#7043BA]
                    dark:bg-[#A78BFA]

                    transition-colors duration-300
                    motion-reduce:transition-none"
                />

                <span
                  className="size-3 rounded-full

                    bg-[#C84E32]
                    dark:bg-[#FF7959]

                    transition-colors duration-300
                    motion-reduce:transition-none"
                />
              </div>

              <span
                className="text-[9px] sm:text-xs
                  uppercase tracking-[0.2em]

                  text-[#625F59]
                  dark:text-white/40

                  transition-colors duration-300
                  motion-reduce:transition-none"
              >
                Ahmedabad, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

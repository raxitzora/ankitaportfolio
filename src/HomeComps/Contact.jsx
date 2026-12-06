"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
// Native SVG icons — no icon library required.
const SvgIcon = ({ children, size = 24, strokeWidth = 1.5, className = "", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" className={className} {...props}>
    {children}
  </svg>
);

const ArrowUpRight = (props) => (
  <SvgIcon {...props}><path d="M5 19L19 5M5 5H19V19" /></SvgIcon>
);
const Instagram = (props) => (
  <SvgIcon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </SvgIcon>
);
const Linkedin = (props) => (
  <SvgIcon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7.5 10V17M11.5 17V10M11.5 13A3 3 0 0 1 17.5 13V17" />
    <circle cx="7.5" cy="7" r="1" fill="currentColor" stroke="none" />
  </SvgIcon>
);
const Mail = (props) => (
  <SvgIcon {...props}>
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="M3 6L12 13L21 6" />
  </SvgIcon>
);
const Copy = (props) => (
  <SvgIcon {...props}>
    <rect x="8" y="8" width="13" height="13" rx="2" />
    <path d="M16 8V5A2 2 0 0 0 14 3H5A2 2 0 0 0 3 5V14A2 2 0 0 0 5 16H8" />
  </SvgIcon>
);
const Check = (props) => (
  <SvgIcon {...props}><path d="M5 12L10 17L20 7" /></SvgIcon>
);
const Sparkles = (props) => (
  <SvgIcon {...props}>
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" />
    <path d="M5 2V6M3 4H7M20 17V21M18 19H22" />
  </SvgIcon>
);

// ===============================
// CONTACT DETAILS
// ===============================

const email = "ankitamokariya28@gmail.com";

const socialLinks = [
  {
    name: "Instagram",
    username: "Instagram",
    href: "https://instagram.com/YOUR_USERNAME",
    icon: Instagram,
    number: "01",
    color: "bg-[#F5AC98] dark:bg-[#FF7959]",
  },
  {
    name: "LinkedIn",
    username: "LinkedIn",
    href: "https://linkedin.com/in/YOUR_USERNAME",
    icon: Linkedin,
    number: "02",
    color: "bg-[#CDB9F5] dark:bg-[#A78BFA]",
  },
  {
    name: "Behance",
    username: "Behance",
    href: "https://behance.net/YOUR_USERNAME",
    icon: null,
    number: "03",
    color: "bg-[#C9DB85] dark:bg-[#C6FF00]",
  },
];

// ===============================
// ANIMATED ARROW
// ===============================

const AnimatedArrow = () => (
  <span className="relative size-7 sm:size-9 md:size-12 overflow-hidden">
    <ArrowUpRight
      strokeWidth={1.5}
      className="absolute inset-0 size-full
        transition-transform duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        group-hover:translate-x-full
        group-hover:-translate-y-full
        motion-reduce:transition-none"
    />

    <ArrowUpRight
      strokeWidth={1.5}
      className="absolute inset-0 size-full
        -translate-x-full translate-y-full
        transition-transform duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        group-hover:translate-x-0
        group-hover:translate-y-0
        motion-reduce:transition-none"
    />
  </span>
);

// ===============================
// CONTACT COMPONENT
// ===============================

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const timeoutRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  // COPY EMAIL

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);
      setCopyError(false);

      clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopyError(true);
    }
  };

  // REVEAL ANIMATION

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 relative isolate w-full min-h-svh
        overflow-hidden

        bg-[#F0EEE9] text-[#242424]
        dark:bg-black dark:text-[#F5F0E8]

        px-5 sm:px-8 md:px-12 lg:px-20
        pt-28 sm:pt-32 md:pt-40
        pb-8 md:pb-12

        transition-colors duration-300
        motion-reduce:transition-none"
    >
      {/* =========================
          ARTISTIC BACKGROUND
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

            [background-image:radial-gradient(#00000018_1px,transparent_1px),linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]

            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        {/* DARK MODE GRID */}

        <div
          className="absolute inset-0
            opacity-0 dark:opacity-100

            [background-image:radial-gradient(#ffffff20_1px,transparent_1px),linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)]

            [background-size:14px_14px,100px_100px,100px_100px]

            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        {/* AMBIENT COLORS */}

        <div
          className="absolute inset-0
            bg-[radial-gradient(ellipse_at_top_right,#A78BFA15,transparent_45%)]"
        />

        <div
          className="absolute inset-0
            bg-[radial-gradient(ellipse_at_bottom_left,#C6FF000D,transparent_45%)]"
        />

        {/* DECORATIVE CIRCLE */}

        <div
          className="absolute -right-24 top-[15%]
            size-64 md:size-[450px]

            rounded-full border
            border-[#7043BA]/15
            dark:border-[#A78BFA]/15"
        />

        {/* BOTTOM FADE */}

        <div
          className="absolute inset-x-0 bottom-0 h-48
            bg-linear-to-t from-[#F0EEE9] to-transparent

            opacity-100 dark:opacity-0
            transition-opacity duration-300
            motion-reduce:transition-none"
        />

        <div
          className="absolute inset-x-0 bottom-0 h-48
            bg-linear-to-t from-black to-transparent

            opacity-0 dark:opacity-100
            transition-opacity duration-300
            motion-reduce:transition-none"
        />
      </div>

      <div className="relative max-w-[1600px] mx-auto">

        {/* =========================
            TOP LABEL
        ========================= */}

        <motion.div
          variants={reveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}

          className="flex items-center justify-between
            gap-4 mb-10 md:mb-16"
        >
          <div className="flex items-center gap-3">
            <span
              className="size-2 rounded-full
                bg-[#759900] dark:bg-[#C6FF00]"
            />

            <span
              className="text-[10px] sm:text-xs
                uppercase tracking-[0.2em]
                text-[#625F59] dark:text-white/60"
            >
              Available for creative projects
            </span>
          </div>

          <span
            className="hidden sm:block
              text-[10px] sm:text-xs
              uppercase tracking-[0.2em]
              text-[#625F59] dark:text-white/40"
          >
            Contact / 04
          </span>
        </motion.div>

        {/* =========================
            MAIN HEADING
        ========================= */}

        <div className="relative mb-12 md:mb-20">

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}

            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.12,
                },
              },
            }}

            className="relative"
          >
            <h1
              className="font-bold uppercase
                leading-[0.9] tracking-[-0.085em]

                text-[clamp(2.8rem,12.5vw,13rem)]

                font-[family-name:var(--font-display)]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    visible: { y: 0, opacity: 1 },
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  LET&apos;S WORK
                </motion.span>
              </span>

              <span className="block py-2 overflow-hidden">
                <motion.span
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    visible: { y: 0, opacity: 1 },
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block
                    text-[#7043BA]
                    dark:text-[#A78BFA]"
                >
                  TOGETHER
                  <span
                    className="text-[#C84E32]
                      dark:text-[#FF7959]"
                  >
                    .
                  </span>
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* DECORATIVE STAR */}

          <motion.div
            aria-hidden="true"
            initial={
              reduceMotion
                ? false
                : { scale: 0, rotate: -90 }
            }
            whileInView={{ scale: 1, rotate: 12 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute right-0 -top-7
              sm:right-8 md:right-16

              text-[#C84E32]
              dark:text-[#FF7959]"
          >
            <Sparkles
              strokeWidth={1.2}
              className="size-8 sm:size-12 md:size-20"
            />
          </motion.div>

          {/* HAND-DRAWN UNDERLINE */}

          <svg
            viewBox="0 0 500 35"
            fill="none"
            aria-hidden="true"
            className="w-[65%] max-w-[650px]
              h-auto mt-2

              text-[#759900]
              dark:text-[#C6FF00]"
          >
            <motion.path
              d="M5 25 Q180 -5 490 15 Q250 12 90 30"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"

              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0 }
              }
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.5,
              }}
            />
          </svg>
        </div>

        {/* =========================
            CONTACT CONTENT
        ========================= */}

        <div
          className="grid grid-cols-1
            lg:grid-cols-2
            gap-14 lg:gap-24"
        >
          {/* LEFT: EMAIL */}

          <motion.div
            variants={reveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-start"
          >
            <span
              className="text-[10px] sm:text-xs
                uppercase tracking-[0.25em]
                text-[#625F59] dark:text-white/40
                mb-5"
            >
              Have something in mind?
            </span>

            <p
              className="max-w-xl
                text-lg sm:text-xl md:text-2xl
                leading-relaxed
                text-[#625F59] dark:text-white/60"
            >
              Whether it&apos;s a creative collaboration,
              a new project, or just a conversation,
              I&apos;d love to hear from you.
            </p>

            {/* EMAIL ADDRESS */}

            <a
              href={`mailto:${email}`}
              className="group relative mt-8 md:mt-10
                max-w-full break-all

                text-[clamp(1rem,2.5vw,2rem)]
                font-medium tracking-tight

                text-[#242424] dark:text-[#F5F0E8]

                hover:text-[#7043BA]
                dark:hover:text-[#A78BFA]

                transition-colors duration-300
                motion-reduce:transition-none"
            >
              {email}

              <span
                className="absolute -bottom-2 left-0
                  h-px w-full origin-left

                  bg-[#7043BA] dark:bg-[#A78BFA]

                  scale-x-0 group-hover:scale-x-100
                  group-focus-visible:scale-x-100

                  transition-transform duration-500
                  motion-reduce:transition-none"
              />
            </a>

            {/* EMAIL BUTTONS */}

            <div className="flex flex-wrap items-center gap-3 mt-9">

              <a
                href={`mailto:${email}`}
                data-cursor-color="#C6FF00"

                className="group relative isolate
                  overflow-hidden

                  inline-flex items-center justify-center
                  gap-3

                  px-6 sm:px-8 py-4 sm:py-5
                  rounded-full

                  bg-[#242424] text-white
                  dark:bg-[#F5F0E8] dark:text-black

                  hover:text-black

                  transition-colors duration-300
                  motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10

                    rounded-full
                    bg-[#C9DB85] dark:bg-[#C6FF00]

                    translate-y-full
                    group-hover:translate-y-0
                    group-focus-visible:translate-y-0

                    transition-transform duration-500
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    motion-reduce:transition-none"
                />

                <Mail size={18} strokeWidth={1.5} />

                <span className="text-sm font-medium">
                  Send an Email
                </span>

                <ArrowUpRight size={18} strokeWidth={1.5} />
              </a>

              {/* COPY EMAIL */}

              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email"}
                title={copied ? "Copied!" : "Copy email"}

                className={`relative inline-flex
                  items-center justify-center
                  gap-2 px-5 py-4 sm:py-5

                  rounded-full border

                  transition-[color,background-color,border-color,scale]
                  duration-300

                  active:scale-95
                  motion-reduce:transition-none

                  ${
                    copied
                      ? "bg-[#C9DB85] dark:bg-[#C6FF00] text-black border-transparent"
                      : "border-black/20 dark:border-white/25 hover:border-[#7043BA] dark:hover:border-[#A78BFA]"
                  }`}
              >
                {copied ? (
                  <Check size={17} strokeWidth={1.5} />
                ) : (
                  <Copy size={17} strokeWidth={1.5} />
                )}

                <span className="text-sm">
                  {copied ? "Copied!" : "Copy"}
                </span>
              </button>
            </div>

            <span
              role="status"
              className="text-xs mt-3
                text-[#625F59] dark:text-white/50"
            >
              {copied
                ? "Email copied to clipboard."
                : copyError
                  ? "Please copy the email address manually."
                  : ""}
            </span>

            {/* LOCATION */}

            <div className="mt-10 md:mt-14">
              <span
                className="text-[10px] uppercase
                  tracking-[0.25em]
                  text-[#625F59] dark:text-white/40"
              >
                Based in
              </span>

              <p className="mt-2 text-lg font-medium">
                Ahmedabad, India
              </p>

              <p
                className="mt-1 text-sm
                  text-[#625F59] dark:text-white/50"
              >
                Open to collaborations worldwide.
              </p>
            </div>
          </motion.div>

          {/* =========================
              RIGHT: SOCIAL LINKS
          ========================= */}

          <div>
            <motion.div
              variants={reveal}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
              }}

              className="flex items-center justify-between
                mb-5 md:mb-8"
            >
              <span
                className="text-[10px] sm:text-xs
                  uppercase tracking-[0.25em]
                  text-[#625F59] dark:text-white/40"
              >
                Find me online
              </span>

              <ArrowUpRight
                size={20}
                strokeWidth={1.3}
                className="text-[#7043BA]
                  dark:text-[#A78BFA]"
              />
            </motion.div>

            <div className="border-t border-black/15 dark:border-white/15">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"

                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 25 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                      delay: reduceMotion ? 0 : index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}

                    className="group relative isolate
                      flex items-center justify-between
                      gap-4 overflow-hidden

                      px-3 sm:px-5
                      py-7 sm:py-9 md:py-11

                      border-b
                      border-black/15 dark:border-white/15

                      hover:text-black
                      focus-visible:text-black

                      transition-colors duration-300
                      motion-reduce:transition-none"
                  >
                    {/* SLIDING COLOR BACKGROUND */}

                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 -z-10

                        ${social.color}

                        origin-left scale-x-0

                        group-hover:scale-x-100
                        group-focus-visible:scale-x-100

                        transition-transform duration-500
                        ease-[cubic-bezier(0.76,0,0.24,1)]
                        motion-reduce:transition-none`}
                    />

                    <div className="flex items-center gap-4 sm:gap-6">

                      {/* SOCIAL NUMBER */}

                      <span
                        className="font-mono text-[10px]
                          opacity-50"
                      >
                        {social.number}
                      </span>

                      {/* SOCIAL ICON */}

                      <span
                        className="flex items-center
                          justify-center shrink-0

                          size-10 sm:size-12 md:size-14
                          rounded-full border border-current/25

                          transition-transform duration-300
                          group-hover:-rotate-12
                          motion-reduce:transition-none"
                      >
                        {Icon ? (
                          <Icon
                            strokeWidth={1.5}
                            className="size-5 md:size-6"
                          />
                        ) : (
                          <span className="text-lg font-bold">
                            Bē
                          </span>
                        )}
                      </span>

                      {/* SOCIAL NAME */}

                      <span
                        className="text-[clamp(1.5rem,4vw,3.5rem)]
                          font-semibold tracking-[-0.06em]

                          font-[family-name:var(--font-display)]"
                      >
                        {social.name}
                      </span>
                    </div>

                    <AnimatedArrow />
                  </motion.a>
                );
              })}
            </div>

            <p
              className="mt-7 text-sm
                text-[#625F59] dark:text-white/50"
            >
              A little creativity goes a long way.
            </p>
          </div>
        </div>

        {/* =========================
            CREATIVE SIGNATURE
        ========================= */}

        <motion.div
          variants={reveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="relative mt-20 md:mt-32
            pb-12 md:pb-16 text-center"
        >
       

        </motion.div>

     

            
      </div>
    </section>
  );
};

export default Contact;

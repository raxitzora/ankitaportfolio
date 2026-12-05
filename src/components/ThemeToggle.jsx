
"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        !mounted
          ? "Toggle theme"
          : isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      title={isDark ? "Light mode" : "Dark mode"}
      data-cursor-color="#C6FF00"
      className="group relative isolate
        inline-flex items-center justify-center
        shrink-0 overflow-hidden

        size-9 sm:size-11 md:size-12
        rounded-full border border-current/30

        transition-all duration-500
        hover:border-[#C6FF00]
        hover:text-black
        active:scale-90

        focus-visible:outline-2
        focus-visible:outline-[#A78BFA]

        motion-reduce:transition-none"
    >
      {/* COLOR WATERFALL */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10
          rounded-full bg-[#C6FF00]
          translate-y-full
          group-hover:translate-y-0
          group-focus-visible:translate-y-0
          transition-transform duration-500
          ease-[cubic-bezier(0.76,0,0.24,1)]
          motion-reduce:transition-none"
      />

      <span className="relative size-4 sm:size-5 md:size-6">

        {/* SUN ICON */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
          className={`absolute inset-0 size-full
            transition-all duration-500
            ease-[cubic-bezier(0.16,1,0.3,1)]
            motion-reduce:transition-none
            ${
              mounted && isDark
                ? "rotate-0 scale-100 opacity-100"
                : "rotate-90 scale-0 opacity-0"
            }`}
        >
          <circle cx="12" cy="12" r="4" />

          <path
            d="M12 2V4
              M12 20V22
              M2 12H4
              M20 12H22
              M4.93 4.93L6.34 6.34
              M17.66 17.66L19.07 19.07
              M4.93 19.07L6.34 17.66
              M17.66 6.34L19.07 4.93"
          />
        </svg>

        {/* MOON ICON */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`absolute inset-0 size-full
            transition-all duration-500
            ease-[cubic-bezier(0.16,1,0.3,1)]
            motion-reduce:transition-none
            ${
              mounted && !isDark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
        >
          <path
            d="M20.9 13.35A9 9 0 0 1
              10.65 3.1
              9 9 0 1 0 20.9 13.35Z"
          />
        </svg>
      </span>
    </button>
  );
};

export default ThemeToggle;

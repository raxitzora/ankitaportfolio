
"use client";

import { useEffect, useRef, useState } from "react";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&";

const HyperText = ({
  text,
  className = "",
  duration = 1200,
}) => {
  const elementRef = useRef(null);
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    const element = elementRef.current;

    let interval;
    let hasAnimated = false;

    const animateText = () => {
      if (hasAnimated) return;

      hasAnimated = true;

      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      const startTime = performance.now();

      interval = setInterval(() => {
        const elapsed = performance.now() - startTime;

        const progress = Math.min(elapsed / duration, 1);

        const revealedCharacters = Math.floor(
          progress * text.length
        );

        const scrambledText = text
          .split("")
          .map((char, index) => {
            if (char === " " || char === ".") {
              return char;
            }

            if (index < revealedCharacters) {
              return char;
            }

            return characters[
              Math.floor(Math.random() * characters.length)
            ];
          })
          .join("");

        setDisplayText(scrambledText);

        if (progress >= 1) {
          clearInterval(interval);
          setDisplayText(text);
        }
      }, 35);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateText();
          observer.disconnect();
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [text, duration]);

  return (
    <span
      ref={elementRef}
      className={`inline-block whitespace-nowrap ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
};

export default HyperText;

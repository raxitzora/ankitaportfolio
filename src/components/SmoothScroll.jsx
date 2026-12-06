"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      autoRaf: true,

      anchors: {
        offset: -96,
      },
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return children;
};

export default SmoothScroll;
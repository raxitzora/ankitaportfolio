
"use client";

import { useEffect, useRef } from "react";

const PALETTE = [
  "#C6FF00",
  "#A78BFA",
  "#FF7959",
  "#FFFFFF",
];

const TRAIL_LIFETIME = 650;
const PARTICLE_LIFETIME = 600;
const MAX_POINTS = 100;
const MAX_PARTICLES = 80;

const CustomCursor = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const deviceQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // Disable on mobile and reduced-motion devices
    if (!deviceQuery.matches || motionQuery.matches) return;

    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    let points = [];
    let particles = [];

    let visible = false;
    let hovering = false;
    let pressing = false;

    let mouse = {
      x: 0,
      y: 0,
      color: "#FFFFFF",
    };

    let ring = {
      x: 0,
      y: 0,
      radius: 15,
    };

    const previousCursor =
      document.documentElement.style.cursor;

    // ===============================
    // RESPONSIVE CANVAS
    // ===============================

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      // Limit resolution for better performance
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      points = [];
      particles = [];

      requestDraw();
    };

    // ===============================
    // ADAPTIVE CURSOR COLOR
    // ===============================

    const getCursorColor = (element) => {
      // Manually assigned colors take priority
      const customColor = element?.closest(
        "[data-cursor-color]"
      );

      if (customColor) {
        return customColor.dataset.cursorColor;
      }

      let current = element;

      while (current && current instanceof Element) {
        const background =
          window.getComputedStyle(current).backgroundColor;

        const values = background.match(/[\d.]+/g);

        if (values && values.length >= 3) {
          const [r, g, b, a = 1] = values.map(Number);

          if (a >= 0.8) {
            const luminance =
              (r * 299 + g * 587 + b * 114) / 1000;

            // Lime background
            if (g > 180 && r > 120 && b < 100) {
              return "#A78BFA";
            }

            // Purple background
            if (b > 180 && r > 100 && g < 190) {
              return "#C6FF00";
            }

            // Orange / coral background
            if (r > 200 && g < 160 && b < 140) {
              return "#171717";
            }

            // Light background
            if (luminance > 160) {
              return "#111111";
            }

            // Dark background
            return "#C6FF00";
          }
        }

        current = current.parentElement;
      }

      return "#C6FF00";
    };

    // ===============================
    // PAINT SPLASH
    // ===============================

    const createSplash = (x, y, color) => {
      const now = performance.now();

      for (let i = 0; i < 16; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 15 + Math.random() * 45;

        particles.push({
          x,
          y,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          radius: 1.5 + Math.random() * 3.5,
          color:
            i % 3 === 0
              ? PALETTE[
                  Math.floor(Math.random() * PALETTE.length)
                ]
              : color,
          time: now,
        });
      }

      particles = particles.slice(-MAX_PARTICLES);
    };

    // ===============================
    // DRAWING ENGINE
    // ===============================

    const draw = (now) => {
      animationFrame = 0;

      ctx.clearRect(0, 0, width, height);

      points = points.filter(
        (point) => now - point.time < TRAIL_LIFETIME
      );

      particles = particles.filter(
        (particle) =>
          now - particle.time < PARTICLE_LIFETIME
      );

      // ARTISTIC BRUSH TRAIL
      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1];
        const current = points[i];

        if (current.break) continue;

        const age = Math.max(0, now - current.time);
        const life = 1 - age / TRAIL_LIFETIME;

        const midX = (previous.x + current.x) / 2;
        const midY = (previous.y + current.y) / 2;

        ctx.globalAlpha = life * 0.85;
        ctx.strokeStyle = current.color;
        ctx.lineWidth = Math.max(
          0.5,
          current.thickness * life
        );

        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();
        ctx.moveTo(previous.x, previous.y);

        ctx.quadraticCurveTo(
          previous.x,
          previous.y,
          midX,
          midY
        );

        ctx.lineTo(current.x, current.y);
        ctx.stroke();
      }

      // CLICK PAINT PARTICLES
      particles.forEach((particle) => {
        const progress = Math.max(
          0,
          (now - particle.time) / PARTICLE_LIFETIME
        );

        const life = 1 - progress;
        const movement = 1 - Math.pow(1 - progress, 3);

        ctx.globalAlpha = life;
        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
          particle.x + particle.dx * movement,
          particle.y + particle.dy * movement,
          particle.radius * life,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.globalAlpha = 1;

      // CURSOR RING
      const targetRadius = pressing
        ? 8
        : hovering
        ? 24
        : 15;

      ring.x += (mouse.x - ring.x) * 0.25;
      ring.y += (mouse.y - ring.y) * 0.25;
      ring.radius += (targetRadius - ring.radius) * 0.2;

      if (visible) {
        ctx.strokeStyle = mouse.color;
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.arc(
          ring.x,
          ring.y,
          ring.radius,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // CENTER BRUSH POINT
        ctx.fillStyle = mouse.color;

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // ARTISTIC CROSSHAIR
        ctx.globalAlpha = 0.8;
        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.moveTo(mouse.x - 6, mouse.y);
        ctx.lineTo(mouse.x + 6, mouse.y);

        ctx.moveTo(mouse.x, mouse.y - 6);
        ctx.lineTo(mouse.x, mouse.y + 6);

        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const ringMoving =
        visible &&
        (
          Math.abs(mouse.x - ring.x) > 0.2 ||
          Math.abs(mouse.y - ring.y) > 0.2 ||
          Math.abs(targetRadius - ring.radius) > 0.1
        );

      // Stop rendering when animation finishes
      if (
        points.length > 0 ||
        particles.length > 0 ||
        ringMoving
      ) {
        requestDraw();
      }
    };

    function requestDraw() {
      if (!animationFrame) {
        animationFrame = requestAnimationFrame(draw);
      }
    }

    // ===============================
    // POINTER MOVEMENT
    // ===============================

    const handleMove = (event) => {
      if (event.pointerType !== "mouse") return;

      const now = performance.now();

      const x = event.clientX;
      const y = event.clientY;

      const wasVisible = visible;

      if (!visible) {
        ring.x = x;
        ring.y = y;
      }

      visible = true;

      document.documentElement.style.cursor = "none";

      mouse.x = x;
      mouse.y = y;

      mouse.color = getCursorColor(event.target);

      hovering = Boolean(
        event.target instanceof Element &&
        event.target.closest(
          "a, button, input, textarea, select, [role='button']"
        )
      );

      const previous = points[points.length - 1];

      const distance = previous
        ? Math.hypot(x - previous.x, y - previous.y)
        : 0;

      // Dynamic brush thickness based on movement
      const thickness = Math.max(
        1,
        Math.min(5, 5 - distance * 0.08)
      );

      if (!previous || distance > 2 || !wasVisible) {
        points.push({
          x,
          y,
          color: mouse.color,
          thickness,
          time: now,
          break:
            !wasVisible ||
            !previous ||
            now - previous.time > 100,
        });
      }

      if (points.length > MAX_POINTS) {
        points = points.slice(-MAX_POINTS);
      }

      requestDraw();
    };

    // ===============================
    // CLICK EVENTS
    // ===============================

    const handleDown = (event) => {
      if (
        event.pointerType !== "mouse" ||
        event.button !== 0
      ) return;

      pressing = true;

      createSplash(
        event.clientX,
        event.clientY,
        getCursorColor(event.target)
      );

      requestDraw();
    };

    const handleUp = () => {
      pressing = false;
      requestDraw();
    };

    const handleLeave = () => {
      visible = false;
      hovering = false;
      pressing = false;

      document.documentElement.style.cursor =
        previousCursor;

      requestDraw();
    };

    // ===============================
    // EVENT LISTENERS
    // ===============================

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("pointermove", handleMove, {
      passive: true,
    });

    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleLeave);

    document.documentElement.addEventListener(
      "pointerleave",
      handleLeave
    );

    window.addEventListener("blur", handleLeave);

    motionQuery.addEventListener("change", handleLeave);
    deviceQuery.addEventListener("change", handleLeave);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleLeave);

      document.documentElement.removeEventListener(
        "pointerleave",
        handleLeave
      );

      window.removeEventListener("blur", handleLeave);

      motionQuery.removeEventListener("change", handleLeave);
      deviceQuery.removeEventListener("change", handleLeave);

      document.documentElement.style.cursor =
        previousCursor;

      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0
        w-full h-full
        z-[2147483647]
        pointer-events-none
        [@media(pointer:coarse)]:hidden
        motion-reduce:hidden"
    />
  );
};

export default CustomCursor;

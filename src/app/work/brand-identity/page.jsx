
"use client";

import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

// ===============================
// PROJECT IMAGES
// ===============================

import brand1 from "../../../../public/BrandCreation/1.jpg";
import brand2 from "../../../../public/BrandCreation/2.jpg";
import brand3 from "../../../../public/BrandCreation/3.jpg";
import brand4 from "../../../../public/BrandCreation/4.jpg";

const images = [brand1, brand2, brand3, brand4];

// ===============================
// SLIDE ANIMATIONS
// ===============================

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "65%" : "-65%",
    opacity: 0,
    scale: 0.96,
  }),

  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },

  exit: (direction) => ({
    x: direction > 0 ? "-65%" : "65%",
    opacity: 0,
    scale: 0.96,
  }),
};

// ===============================
// ARROW ICON
// ===============================

const Arrow = ({ direction }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`size-5 sm:size-6 md:size-8 ${
      direction === "left" ? "rotate-180" : ""
    }`}
  >
    <path
      d="M4 12H20M13 5L20 12L13 19"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ===============================
// NAVIGATION BUTTON
// ===============================



const NavigationButton = ({ direction, onClick }) => {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Previous image" : "Next image"}
      data-cursor-color="#A78BFA"
      className={`group absolute z-20
        top-1/2 -translate-y-1/2

        flex items-center justify-center

        size-11 sm:size-14

        [@media(hover:hover)_and_(pointer:fine)]:inset-y-0
        [@media(hover:hover)_and_(pointer:fine)]:translate-y-0
        [@media(hover:hover)_and_(pointer:fine)]:h-full
        [@media(hover:hover)_and_(pointer:fine)]:w-[35%]

        focus-visible:outline-none
        select-none touch-manipulation

        ${isLeft ? "left-0" : "right-0"}`}
    >
      <span
        className={`relative isolate overflow-hidden
          flex items-center justify-center

          size-11 sm:size-14
          md:size-24 lg:size-32 xl:size-36

          rounded-full border

          bg-[#F0EEE9]/95
          border-black/25
          text-[#242424]

          dark:bg-black/90
          dark:border-white/40
          dark:text-white

          transition-[opacity,transform,translate,scale,color,border-color]
          duration-300
          ease-[cubic-bezier(0.16,1,0.3,1)]

          [@media(hover:hover)_and_(pointer:fine)]:opacity-0
          [@media(hover:hover)_and_(pointer:fine)]:scale-75

          group-hover:opacity-100
          group-hover:scale-100
          group-hover:translate-x-0

          group-focus-visible:opacity-100
          group-focus-visible:scale-100
          group-focus-visible:translate-x-0
          group-focus-visible:ring-2
          group-focus-visible:ring-[#7043BA]

          group-active:scale-90

          group-hover:text-black
          dark:group-hover:text-black

          group-focus-visible:text-black
          dark:group-focus-visible:text-black

          motion-reduce:transition-none

          ${
            isLeft
              ? "[@media(hover:hover)_and_(pointer:fine)]:-translate-x-5"
              : "[@media(hover:hover)_and_(pointer:fine)]:translate-x-5"
          }`}
      >
        {/* Animated background */}

        <span
          aria-hidden="true"
          className={`absolute inset-0 -z-10
            rounded-full

            bg-[#C9DB85]
            dark:bg-[#C6FF00]

            ${isLeft ? "translate-x-full" : "-translate-x-full"}

            group-hover:translate-x-0
            group-focus-visible:translate-x-0

            transition-transform duration-500
            ease-[cubic-bezier(0.76,0,0.24,1)]
            motion-reduce:transition-none`}
        />

        {/* Arrow and label */}

        <span className="flex flex-col items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`size-5 sm:size-6 md:size-10 lg:size-12
              ${isLeft ? "rotate-180" : ""}`}
          >
            <path
              d="M4 12H20M13 5L20 12L13 19"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="hidden lg:block text-[10px]
            uppercase tracking-[0.2em] font-medium">
            {isLeft ? "Previous" : "Next"}
          </span>
        </span>
      </span>
    </button>
  );
};


// ===============================
// BRAND IDENTITY PAGE
// ===============================

const BrandIdentity = () => {
  const [[page, direction], setPage] = useState([0, 0]);


  const reduceMotion = useReducedMotion();

  const imageIndex =
    ((page % images.length) + images.length) %
    images.length;

  // ===============================
  // AUTOMATIC IMAGE DIMENSIONS
  // ===============================

  const currentImage = images[imageIndex];

  const aspectRatio =
    currentImage.width / currentImage.height;

  // Maximum image height: 75% of viewport.
  // Width is automatically calculated from aspect ratio.

  const galleryWidth = `min(100%, ${75 * aspectRatio}svh)`;

  // ===============================
  // NEXT / PREVIOUS IMAGE
  // ===============================

  const paginate = useCallback((newDirection) => {
    setPage(([currentPage]) => [
      currentPage + newDirection,
      newDirection,
    ]);
  }, []);

  // ===============================
  // THUMBNAIL NAVIGATION
  // ===============================

  const goToImage = (targetIndex) => {
    setPage(([currentPage, currentDirection]) => {
      const currentIndex =
        ((currentPage % images.length) + images.length) %
        images.length;

      if (targetIndex === currentIndex) {
        return [currentPage, currentDirection];
      }

      const difference = targetIndex - currentIndex;

      return [
        currentPage + difference,
        difference > 0 ? 1 : -1,
      ];
    });
  };

  // ===============================
  // KEYBOARD NAVIGATION
  // ===============================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest(
          "input, textarea, select, [contenteditable]"
        )
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        paginate(1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        paginate(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [paginate]);

  // ===============================
  // MOUSE POSITION
  // ===============================


const handlePointerMove = (event) => {
  if (event.pointerType !== "mouse") return;

  const bounds =
    event.currentTarget.getBoundingClientRect();

  const position =
    (event.clientX - bounds.left) / bounds.width;

  const side =
    position < 0.35
      ? "left"
      : position > 0.65
        ? "right"
        : null;

  setHoverSide((previous) =>
    previous === side ? previous : side
  );
};

  // ===============================
  // SWIPE / DRAG
  // ===============================

  const handleDragEnd = (_, info) => {
    const distance = info.offset.x;
    const velocity = info.velocity.x;

    if (distance < -70 || velocity < -500) {
      paginate(1);
    } else if (distance > 70 || velocity > 500) {
      paginate(-1);
    }
  };

  return (
    <main
      className="relative min-h-svh w-full
        overflow-hidden

        bg-[#F0EEE9] text-[#242424]
        dark:bg-black dark:text-[#F5F0E8]

        px-4 sm:px-8 md:px-12 lg:px-16
        pt-24 sm:pt-28 md:pt-32 pb-10

        transition-colors duration-300
        motion-reduce:transition-none"
    >
      <div className="max-w-[1800px] mx-auto">

        {/* =========================
            PROJECT HEADER
        ========================= */}

        <div
          className="flex items-center
            justify-between gap-4 mb-6"
        >
          <Link
            href="/"
            className="group inline-flex
              items-center gap-3

              text-[10px] sm:text-xs
              uppercase tracking-[0.15em]

              text-[#625F59]
              dark:text-white/60

              hover:text-[#7043BA]
              dark:hover:text-[#A78BFA]

              transition-colors duration-300
              motion-reduce:transition-none"
          >
            <span
              className="flex items-center justify-center
                size-9 sm:size-11
                rounded-full border border-current/30

                transition-transform duration-300
                group-hover:-translate-x-1
                motion-reduce:transition-none"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="size-4"
              >
                <path
                  d="M19 12H5M12 5L5 12L12 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            Back to Home
          </Link>

          <span
            className="text-[9px] sm:text-xs
              uppercase tracking-[0.2em]
              text-[#625F59] dark:text-white/40
              transition-colors duration-300"
          >
            Graphic Design / 01
          </span>
        </div>

        {/* =========================
            TITLE AND IMAGE COUNTER
        ========================= */}

        <div
          className="flex items-end justify-between
            gap-3 mb-5 md:mb-8"
        >
          <h1
            className="text-[clamp(1.6rem,5vw,5rem)]
              font-bold uppercase leading-none
              tracking-[-0.07em]
              font-[family-name:var(--font-display)]"
          >
            BRAND IDENTITY

            <span
              className="text-[#C84E32]
                dark:text-[#FF7959]
                transition-colors duration-300"
            >
              .
            </span>
          </h1>

          <div
            aria-live="polite"
            aria-atomic="true"
            className="flex items-baseline gap-2
              shrink-0 font-mono"
          >
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.span
                key={imageIndex}
                initial={
                  reduceMotion
                    ? false
                    : { y: 10, opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 1 }
                    : { y: -10, opacity: 0 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                }}
                className="text-xl sm:text-3xl
                  font-semibold
                  text-[#7043BA]
                  dark:text-[#A78BFA]"
              >
                {String(imageIndex + 1).padStart(
                  2,
                  "0"
                )}
              </motion.span>
            </AnimatePresence>

            <span
              className="text-xs sm:text-sm
                text-[#625F59]
                dark:text-white/40"
            >
              / {String(images.length).padStart(2, "0")}
            </span>
          </div>
        </div>

     

 



{/* ADAPTIVE IMAGE GALLERY */}

<div
  role="region"
  aria-roledescription="carousel"
  aria-label="Brand identity gallery"
  className="relative isolate w-full
    flex items-center justify-center
    min-h-[180px] py-2 sm:py-4"
>
  {/* Adaptive image container */}

  <div
    className="relative isolate mx-auto
      max-w-full overflow-hidden
      rounded-xl md:rounded-2xl
      bg-transparent

      transition-[width,aspect-ratio]
      duration-500
      ease-[cubic-bezier(0.22,1,0.36,1)]
      motion-reduce:transition-none"

    style={{
      width: galleryWidth,
      aspectRatio: aspectRatio,
    }}
  >
    {/* Only one main image at a time */}

    <motion.div
      key={page}

      initial={
        reduceMotion || direction === 0
          ? false
          : {
              x: direction > 0 ? "25%" : "-25%",
              opacity: 0,
              scale: 0.98,
            }
      }

      animate={{
        x: 0,
        opacity: 1,
        scale: 1,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}

      drag="x"

      dragConstraints={{
        left: 0,
        right: 0,
      }}

      dragElastic={0.25}
      dragMomentum={false}

      onDragEnd={handleDragEnd}

      className="absolute inset-0
        touch-pan-y select-none
        cursor-grab active:cursor-grabbing"
    >
      <Image
        src={currentImage}
        alt={`Brand identity artwork ${
          imageIndex + 1
        } of ${images.length}`}

        fill
        draggable={false}
        loading="eager"

        sizes="(max-width: 768px) 100vw, 90vw"

        quality={90}

        className="object-contain
          pointer-events-none select-none"
      />
    </motion.div>
  </div>

  {/* Large left navigation zone */}

  <NavigationButton
    direction="left"
    onClick={() => paginate(-1)}
  />

  {/* Large right navigation zone */}

  <NavigationButton
    direction="right"
    onClick={() => paginate(1)}
  />
</div>



        {/* =========================
            SLIDE PROGRESS INDICATORS
        ========================= */}

        <div
          className="flex items-center gap-2
            mt-4 md:mt-5"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goToImage(index)}
              aria-label={`View image ${index + 1}`}
              aria-current={
                imageIndex === index
                  ? "true"
                  : undefined
              }
              className="flex-1 py-2 rounded-full
                focus-visible:outline-2
                focus-visible:outline-[#7043BA]"
            >
              <span
                className={`block h-[3px] rounded-full

                  transition-colors duration-300
                  motion-reduce:transition-none

                  ${
                    imageIndex === index
                      ? `bg-[#7043BA]
                         dark:bg-[#C6FF00]`
                      : `bg-black/10
                         dark:bg-white/15`
                  }`}
              />
            </button>
          ))}
        </div>

        {/* =========================
            IMAGE THUMBNAILS
        ========================= */}

        <div
          className="flex items-center justify-center
            gap-3 sm:gap-4 mt-5 md:mt-8"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"

              onClick={() => goToImage(index)}

              aria-label={`View artwork ${index + 1}`}

              aria-current={
                imageIndex === index
                  ? "true"
                  : undefined
              }

              className={`group relative
                w-[18%] max-w-[110px]
                aspect-[4/3]

                rounded-lg overflow-hidden border-2

                transition-[opacity,transform,translate,scale,border-color]
                duration-300

                hover:opacity-100
                hover:-translate-y-1
                active:scale-95

                focus-visible:outline-2
                focus-visible:outline-[#7043BA]

                motion-reduce:transition-none

                ${
                  imageIndex === index
                    ? `border-[#7043BA]
                       dark:border-[#C6FF00]
                       opacity-100`
                    : `border-transparent
                       opacity-50`
                }`}
            >
              <Image
                src={image}
                alt={`Artwork thumbnail ${index + 1}`}
                fill
                sizes="110px"
                quality={65}
                draggable={false}
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {/* =========================
            INTERACTION HINT
        ========================= */}

        <div
          className="flex items-center justify-center
            gap-3 mt-6

            text-[9px] sm:text-[10px]
            uppercase tracking-[0.25em]

            text-[#625F59]
            dark:text-white/40

            transition-colors duration-300"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="size-5"
          >
            <path
              d="M3 12H21M7 8L3 12L7 16M17 8L21 12L17 16"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="hidden sm:inline">
            Drag or use arrow keys to explore
          </span>

          <span className="sm:hidden">
            Swipe to explore
          </span>
        </div>
      </div>
    </main>
  );
};

export default BrandIdentity;

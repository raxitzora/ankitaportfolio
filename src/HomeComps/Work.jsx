
import React from "react";
import Image from "next/image";
import Link from "next/link";
import ArtisticText from "@/components/ArtisticText";

// ===============================
// WORK DATA
// ===============================

const works = [
  {
    id: 1,
    title: "RealMe Brand Identity Images",
    description: "Visual identity, branding and creative direction.",
    category: "GRAPHIC DESIGN",
    image: "/BrandCreation/4.jpg",
    link: "/work/brand-identity",
    aspect: "aspect-[4/3]",
    position: "md:col-span-7",
  },
  {
    id: 2,
    title: "Full Business Design",
    description: "Creative storytelling through visual carousels.",
    category: "Graphic Design",
    image: "/FullBusiness/6.png",
    link: "/work/Business-design",
    aspect: "aspect-square",
    position: "md:col-span-4 md:col-start-9 md:mt-32",
  },
  {
    id: 3,
    title: "Social Media",
    description: "Engaging visuals designed for digital platforms.",
    category: "SOCIAL MEDIA",
    image: "/works/social-media.png",
    link: "/work/social-media",
    aspect: "aspect-[3/4]",
    position: "md:col-span-4 md:col-start-2",
  },
  {
    id: 4,
    title: "AI Creative",
    description: "Exploring creativity through artificial intelligence.",
    category: "AI GENERATIVE DESIGN",
    image: "/works/ai-creative.png",
    link: "/work/ai-creative",
    aspect: "aspect-[16/10]",
    position: "md:col-span-6 md:col-start-7 md:mt-28",
  },
  {
    id: 5,
    title: "Video Editing",
    description: "Visual storytelling through motion and editing.",
    category: "VIDEO EDITING",
    image: "/works/video.png",
    link: "/work/video-editing",
    aspect: "aspect-video",
    position: "md:col-span-8 md:col-start-3 md:mt-16",
  },
];

// ===============================
// ANIMATED ARROW
// ===============================

const AnimatedArrow = () => (
  <span
    aria-hidden="true"
    className="relative size-5 overflow-hidden shrink-0"
  >
    {[0, 1].map((index) => (
      <svg
        key={index}
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute inset-0 size-5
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
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ))}
  </span>
);

// ===============================
// WORK COMPONENT
// ===============================

const Work = () => {
  return (
    <section
      id="work"
      className="scroll-mt-24 relative w-full

        bg-[#F0EEE9] text-[#242424]
        dark:bg-black dark:text-white

        px-5 sm:px-8 md:px-12 lg:px-20
        py-24 md:py-36

        transition-colors duration-300 ease-in-out
        motion-reduce:transition-none"
    >
      {/* =========================
          SECTION HEADING
      ========================= */}

      <div className="mb-24 md:mb-36 text-center">
        <ArtisticText text="WORK." />
      </div>

      {/* =========================
          ASYMMETRIC WORK GALLERY
      ========================= */}

      <div
        className="max-w-[1600px] mx-auto
          grid grid-cols-1 md:grid-cols-12
          gap-x-8 gap-y-16 md:gap-y-24
          items-start"
      >
        {works.map((work, index) => (
          <article
            key={work.id}
            className={`min-w-0 ${work.position}`}
          >
            {/* =========================
                WORK IMAGE
            ========================= */}

            <Link
              href={work.link}
              aria-label={`View ${work.title}`}
              className={`group relative block w-full
                overflow-hidden

                bg-[#E7E4DD]
                dark:bg-neutral-900

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#7043BA]
                dark:focus-visible:outline-white

                transition-colors duration-300
                motion-reduce:transition-none

                ${work.aspect}`}
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-105
                  motion-reduce:transition-none
                  motion-reduce:transform-none"
              />

              {/* =========================
                  IMAGE HOVER OVERLAY
              ========================= */}

              <div
                aria-hidden="true"
                className="absolute inset-0
                  bg-black opacity-0

                  group-hover:opacity-25
                  group-focus-visible:opacity-25

                  dark:group-hover:opacity-30
                  dark:group-focus-visible:opacity-30

                  transition-opacity duration-500
                  motion-reduce:transition-none"
              />

              {/* =========================
                  VIEW WORK BUTTON
              ========================= */}

              <div
                aria-hidden="true"
                className="absolute inset-0
                  flex items-center justify-center
                  pointer-events-none"
              >
                <span
                  className="relative isolate overflow-hidden
                    inline-flex items-center justify-center
                    rounded-full border

                    px-7 py-4 sm:px-9 sm:py-5

                    bg-[#F0EEE9]/95
                    text-[#242424]
                    border-[#C9DB85]

                    dark:bg-black/85
                    dark:text-[#C6FF00]
                    dark:border-[#C6FF00]

                    opacity-0 translate-y-6 scale-90

                    transition-[opacity,transform,translate,scale,color,background-color,border-color]
                    duration-500
                    ease-[cubic-bezier(0.16,1,0.3,1)]

                    group-hover:opacity-100
                    group-hover:translate-y-0
                    group-hover:scale-100
                    group-hover:text-black
                    dark:group-hover:text-black

                    group-active:scale-90

                    group-focus-visible:opacity-100
                    group-focus-visible:translate-y-0
                    group-focus-visible:scale-100
                    group-focus-visible:text-black
                    dark:group-focus-visible:text-black

                    [@media(hover:none)]:opacity-100
                    [@media(hover:none)]:translate-y-0
                    [@media(hover:none)]:scale-100

                    motion-reduce:transition-none"
                >
                  {/* =========================
                      WATERFALL FILL
                  ========================= */}

                  <span
                    className="absolute inset-0 -z-10
                      rounded-full

                      bg-[#C9DB85]
                      dark:bg-[#C6FF00]

                      -translate-x-full

                      transition-[transform,translate,background-color]
                      duration-500
                      ease-[cubic-bezier(0.76,0,0.24,1)]

                      group-hover:translate-x-0
                      group-focus-visible:translate-x-0
                      group-active:translate-x-0

                      motion-reduce:transition-none"
                  />

                  {/* =========================
                      BUTTON CONTENT
                  ========================= */}

                  <span
                    className="relative z-10
                      flex items-center gap-4
                      text-xs sm:text-sm font-semibold
                      tracking-widest whitespace-nowrap
                      font-[family-name:var(--font-body)]"
                  >
                    VIEW WORK

                    <AnimatedArrow />
                  </span>
                </span>
              </div>
            </Link>

            {/* =========================
                WORK INFORMATION
            ========================= */}

            <div className="mt-5 md:mt-6">

              {/* CATEGORY AND INDEX */}

              <div
                className="flex items-center justify-between
                  text-[10px] sm:text-xs
                  tracking-[0.15em]

                  text-[#625F59]
                  dark:text-white/50

                  transition-colors duration-300
                  motion-reduce:transition-none

                  font-[family-name:var(--font-body)]"
              >
                <span>{work.category}</span>

                <span>
                  / {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* =========================
                  PROJECT TITLE
              ========================= */}

              <h3
                className="mt-3 text-2xl sm:text-3xl
                  lg:text-4xl font-semibold tracking-tight
                  font-[family-name:var(--font-display)]"
              >
                <Link
                  href={work.link}
                  className="
                    text-[#242424]
                    hover:text-[#7043BA]

                    dark:text-white
                    dark:hover:text-white/70

                    transition-colors duration-300
                    motion-reduce:transition-none"
                >
                  {work.title}
                </Link>
              </h3>

              {/* =========================
                  PROJECT DESCRIPTION
              ========================= */}

              <p
                className="mt-2 text-sm sm:text-base
                  leading-relaxed

                  text-[#625F59]
                  dark:text-white/60

                  transition-colors duration-300
                  motion-reduce:transition-none

                  font-[family-name:var(--font-body)]"
              >
                {work.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Work;

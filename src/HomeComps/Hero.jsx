
// "use client";

// import React, { useEffect, useRef } from "react";

// const Hero = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const section = sectionRef.current;

//     if (!section) return;

//     const reducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     if (reducedMotion.matches) return;

//     const animations = [];
//     let observer;

//     const animate = (element, keyframes, options) => {
//       if (!element) return;

//       animations.push(
//         element.animate(keyframes, {
//           fill: "both",
//           easing: "cubic-bezier(0.16, 1, 0.3, 1)",
//           ...options,
//         })
//       );
//     };

//     const playAnimation = () => {
//       // TYPOGRAPHY REVEAL
//       section.querySelectorAll("[data-word]").forEach(
//         (word, index) => {
//           animate(
//             word,
//             [
//               {
//                 opacity: 0,
//                 transform: `translate3d(0, ${
//                   index % 2 === 0 ? 70 : -70
//                 }px, 0) rotate(${
//                   index % 2 === 0 ? -8 : 8
//                 }deg)`,
//               },
//               {
//                 opacity: 1,
//                 transform:
//                   "translate3d(0, 0, 0) rotate(0deg)",
//               },
//             ],
//             {
//               duration: 950,
//               delay: index * 130,
//             }
//           );
//         }
//       );

//       // LAVENDER PAPER CUTOUT
//       animate(
//         section.querySelector("[data-paper]"),
//         [
//           {
//             transform: "scaleX(0) rotate(-4deg)",
//           },
//           {
//             transform: "scaleX(1) rotate(-4deg)",
//           },
//         ],
//         {
//           duration: 750,
//           delay: 200,
//         }
//       );

//       // HAND-DRAWN UNDERLINE
//       const underline = section.querySelector(
//         "[data-underline]"
//       );

//       if (underline) {
//         const length = underline.getTotalLength();

//         animate(
//           underline,
//           [
//             {
//               strokeDasharray: `${length}`,
//               strokeDashoffset: length,
//             },
//             {
//               strokeDasharray: `${length}`,
//               strokeDashoffset: 0,
//             },
//           ],
//           {
//             duration: 850,
//             delay: 900,
//           }
//         );
//       }

//       // ARTISTIC DOODLES
//       section.querySelectorAll("[data-doodle]").forEach(
//         (item, index) => {
//           animate(
//             item,
//             [
//               {
//                 opacity: 0,
//                 transform: "scale(0) rotate(-90deg)",
//               },
//               {
//                 opacity: 1,
//                 transform: "scale(1.1) rotate(15deg)",
//               },
//               {
//                 opacity: 1,
//                 transform: "scale(1) rotate(0deg)",
//               },
//             ],
//             {
//               duration: 750,
//               delay: 700 + index * 120,
//             }
//           );
//         }
//       );

//       // DESCRIPTION AND SMALL DETAILS
//       section.querySelectorAll("[data-reveal]").forEach(
//         (item, index) => {
//           animate(
//             item,
//             [
//               {
//                 opacity: 0,
//                 transform: "translateY(20px)",
//               },
//               {
//                 opacity: 1,
//                 transform: "translateY(0)",
//               },
//             ],
//             {
//               duration: 800,
//               delay: 1000 + index * 100,
//             }
//           );
//         }
//       );
//     };

//     // SCROLL-TRIGGERED ANIMATION
//     observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           playAnimation();
//           observer.disconnect();
//         }
//       },
//       {
//         threshold: 0.2,
//       }
//     );

//     observer.observe(section);

//     return () => {
//       observer?.disconnect();

//       animations.forEach((animation) => {
//         animation.cancel();
//       });
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       id="home"
//       className="relative isolate min-h-svh w-full
//         bg-black text-white
//         flex items-center justify-center
//         px-4 sm:px-8 md:px-12
//         py-28 md:py-36 overflow-hidden"
//     >
//       {/* =========================
//           DOTS AND GRID BACKGROUND
//       ========================= */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 -z-10
//           pointer-events-none
//           [background-image:radial-gradient(circle,#ffffff24_0.7px,transparent_0.8px),linear-gradient(#ffffff06_1px,transparent_1px),linear-gradient(90deg,#ffffff06_1px,transparent_1px)]
//           [background-size:12px_12px,100px_100px,100px_100px]"
//       />

//       {/* BACKGROUND VIGNETTE */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 -z-10
//           pointer-events-none
//           [background-image:radial-gradient(ellipse_at_center,transparent_30%,black_100%)]"
//       />

//       {/* =========================
//           ARTISTIC BACKGROUND ELEMENTS
//       ========================= */}

//       {/* CORAL STAR */}
//       <svg
//         data-doodle
//         aria-hidden="true"
//         viewBox="0 0 80 80"
//         className="absolute top-[12%] right-[9%]
//           w-9 sm:w-14 md:w-20
//           pointer-events-none"
//       >
//         <path
//           d="M40 0L47 31L80 40L47 48
//             L40 80L32 48L0 40L32 31Z"
//           fill="#FF7959"
//         />
//       </svg>

//       {/* HAND-DRAWN LAVENDER CIRCLE */}
//       <svg
//         data-doodle
//         aria-hidden="true"
//         viewBox="0 0 130 90"
//         className="absolute bottom-[10%] left-[5%]
//           w-16 sm:w-24 md:w-32
//           pointer-events-none opacity-70"
//       >
//         <path
//           d="M115 22C80 -10 5 5 8 45
//             S110 100 122 45
//             S50 -10 20 30"
//           fill="none"
//           stroke="#A78BFA"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//       </svg>

//       {/* SMALL LIME CROSS */}
//       <svg
//         data-doodle
//         aria-hidden="true"
//         viewBox="0 0 40 40"
//         className="absolute top-[23%] left-[7%]
//           w-4 sm:w-6 md:w-9
//           pointer-events-none"
//       >
//         <path
//           d="M5 5L35 35M35 5L5 35"
//           stroke="#C6FF00"
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//       </svg>

//       {/* =========================
//           MAIN CONTENT
//       ========================= */}
//       <div
//         className="relative z-10 w-full
//           max-w-[1500px] mx-auto text-center"
//       >
//         {/* EDITORIAL LABEL */}
//         <div
//           data-reveal
//           className="mb-8 sm:mb-12
//             flex items-center justify-center gap-3"
//         >
//           <span className="size-2 rounded-full bg-[#C6FF00]" />

//           <span
//             className="text-[9px] sm:text-xs
//               tracking-[0.25em] uppercase
//               text-white/60
//               font-[family-name:var(--font-body)]"
//           >
//             Independent Creative
//           </span>
//         </div>

//         {/* =========================
//             ARTISTIC TYPOGRAPHY
//         ========================= */}
//         <h1
//           aria-label="I'm Ankita, based in Ahmedabad."
//           className="uppercase font-bold
//             tracking-[-0.075em] leading-[1.05]
//             text-[clamp(1.25rem,7vw,8rem)]
//             font-[family-name:var(--font-display)]"
//         >
//           {/* FIRST LINE */}
//           <span
//             aria-hidden="true"
//             className="flex items-center justify-center
//               gap-[1.5vw] whitespace-nowrap"
//           >
//             {/* I'M */}
//             <span
//               data-word
//               data-cursor-color="#C6FF00"
//               className="inline-block"
//             >
//               <span
//                 className="inline-block
//                   transition-transform duration-500
//                   hover:-translate-y-2 hover:-rotate-3
//                   motion-reduce:transform-none
//                   motion-reduce:transition-none"
//               >
//                 I'M
//               </span>
//             </span>

//             {/* ANKITA PAPER CUTOUT */}
//             <span
//               data-word
//               data-cursor-color="#171717"
//               className="relative isolate inline-block
//                 px-[0.7vw] py-[0.4vw]"
//             >
//               <span
//                 data-paper
//                 className="absolute -z-10
//                   -inset-x-[0.4vw] -inset-y-[0.2vw]
//                   bg-[#A78BFA] origin-left -rotate-4
//                   [clip-path:polygon(0_5%,100%_0,98%_95%,2%_100%)]"
//               />

//               <span
//                 className="inline-block text-black
//                   -rotate-4
//                   transition-transform duration-500
//                   hover:rotate-2 hover:scale-105
//                   motion-reduce:transition-none"
//               >
//                 ANKITA,
//               </span>
//             </span>

//             {/* BASED IN */}
//             <span
//               data-word
//               data-cursor-color="#FF7959"
//               className="inline-block whitespace-nowrap"
//             >
//               <span
//                 className="inline-block
//                   transition-transform duration-500
//                   hover:translate-x-1
//                   motion-reduce:transition-none"
//               >
//                 BASED IN
//               </span>
//             </span>
//           </span>

//           {/* SECOND LINE */}
//           <span
//             aria-hidden="true"
//             className="block mt-2 sm:mt-4"
//           >
//             <span
//               data-word
//               data-cursor-color="#C6FF00"
//               className="relative inline-block"
//             >
//               {/* CITY TEXT */}
//               <span
//                 className="inline-block
//                   transition-transform duration-500
//                   hover:-translate-y-2
//                   motion-reduce:transform-none
//                   motion-reduce:transition-none"
//               >
//                 AHMEDABAD
//                 <span className="text-[#C6FF00]">.</span>
//               </span>

//               {/* HAND-DRAWN LIME UNDERLINE */}
//               <svg
//                 viewBox="0 0 500 40"
//                 className="absolute left-0
//                   -bottom-[2vw] w-full
//                   overflow-visible pointer-events-none"
//               >
//                 <path
//                   data-underline
//                   d="M5 25Q200 -10 490 15
//                     Q250 10 65 35"
//                   fill="none"
//                   stroke="#C6FF00"
//                   strokeWidth="4"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>

//               {/* SMALL CORAL SPARKLE */}
//               <svg
//                 data-doodle
//                 viewBox="0 0 60 60"
//                 className="absolute
//                   -right-[3vw] -top-[1vw]
//                   w-[3.5vw] max-w-12
//                   pointer-events-none"
//               >
//                 <path
//                   d="M30 0L36 24L60 30
//                     L36 36L30 60L24 36
//                     L0 30L24 24Z"
//                   fill="#FF7959"
//                 />
//               </svg>
//             </span>
//           </span>
//         </h1>

//         {/* =========================
//             DESCRIPTION
//         ========================= */}
//         <div
//           data-reveal
//           className="mt-12 sm:mt-16 md:mt-20"
//         >
//           <p
//             className="max-w-2xl mx-auto
//               text-sm sm:text-base md:text-lg lg:text-xl
//               leading-relaxed font-normal text-white/70
//               font-[family-name:var(--font-body)]"
//           >
//             I'm a{" "}
//             <span
//               data-cursor-color="#C6FF00"
//               className="text-white font-medium
//                 transition-colors duration-300
//                 hover:text-[#C6FF00]"
//             >
//               graphic designer,
//             </span>{" "}
//             <span
//               data-cursor-color="#A78BFA"
//               className="text-white font-medium
//                 transition-colors duration-300
//                 hover:text-[#A78BFA]"
//             >
//               AI generalist,
//             </span>{" "}
//             and{" "}
//             <span
//               data-cursor-color="#FF7959"
//               className="text-white font-medium
//                 transition-colors duration-300
//                 hover:text-[#FF7959]"
//             >
//               video editor
//             </span>{" "}
//             based in Ahmedabad. I create meaningful visual
//             experiences by combining creativity, design,
//             and technology.
//           </p>
//         </div>

//         {/* CREATIVE SIGNATURE */}
//         <div
//           data-reveal
//           className="mt-8 md:mt-12"
//         >
//           <span
//             data-cursor-color="#A78BFA"
//             className="text-lg sm:text-xl md:text-2xl
//               italic text-[#A78BFA]
//               font-[family-name:var(--font-accent)]"
//           >
//             Creativity without boundaries.
//           </span>
//         </div>
//       </div>

//       {/* =========================
//           BOTTOM EDITORIAL DETAILS
//       ========================= */}
//       <div
//         data-reveal
//         className="absolute bottom-6 sm:bottom-10
//           left-5 right-5 sm:left-10 sm:right-10
//           flex items-center justify-between"
//       >
//         {/* COLOR PALETTE */}
//         <div className="flex items-center gap-2">
//           <span
//             data-cursor-color="#171717"
//             className="size-2.5 sm:size-3
//               rounded-full bg-[#C6FF00]"
//           />

//           <span
//             data-cursor-color="#171717"
//             className="size-2.5 sm:size-3
//               rounded-full bg-[#A78BFA]"
//           />

//           <span
//             data-cursor-color="#171717"
//             className="size-2.5 sm:size-3
//               rounded-full bg-[#FF7959]"
//           />
//         </div>

//         <span
//           className="text-[8px] sm:text-[10px]
//             tracking-[0.2em] uppercase text-white/30"
//         >
//           Design / Art / Technology
//         </span>
//       </div>
//     </section>
//   );
// };

// export default Hero;

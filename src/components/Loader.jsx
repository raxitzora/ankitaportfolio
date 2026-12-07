
"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1];

const software = [
  {
    name: "Photoshop",
    text: "Ps",
    color: "#31A8FF",
    bg: "#001E36",
  },
  {
    name: "Illustrator",
    text: "Ai",
    color: "#FF9A00",
    bg: "#330000",
  },
  {
    name: "After Effects",
    text: "Ae",
    color: "#9999FF",
    bg: "#00005B",
  },
  {
    name: "Premiere Pro",
    text: "Pr",
    color: "#9999FF",
    bg: "#00005B",
  },
  {
    name: "Blender",
    image: "/software/blender.svg",
    color: "#F5792A",
    bg: "#211A15",
  },
  {
    name: "Cinema 4D",
    image: "/software/cinema4d.svg",
    color: "#A78BFA",
    bg: "#171526",
  },
];

// ========================================
// SOFTWARE ICONS
// ========================================

const SoftwareDock = () => (
  <motion.div
    initial={{ opacity: 0, y: -30, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.4, ease }}
    className="absolute top-[5%] left-1/2 -translate-x-1/2
      flex items-center gap-2 sm:gap-4
      p-2 sm:p-4 rounded-xl sm:rounded-2xl
      border border-white/15
      bg-[#17151F]
      shadow-[0_10px_60px_#A78BFA20]"
  >
    {software.map((item, index) => (
      <motion.div
        key={item.name}
        title={item.name}
        initial={{ opacity: 0, scale: 0, y: -15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.3,
          delay: index * 0.055,
          ease,
        }}
        style={{
          backgroundColor: item.bg,
          borderColor: `${item.color}90`,
          color: item.color,
          boxShadow: `0 0 20px ${item.color}18`,
        }}
        className="size-9 sm:size-14 md:size-16
          flex items-center justify-center
          rounded-lg sm:rounded-xl
          border-2 font-semibold
          text-lg sm:text-2xl md:text-3xl"
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="size-[75%] object-contain"
          />
        ) : (
          item.text
        )}
      </motion.div>
    ))}
  </motion.div>
);

// ========================================
// WINDOW HEADER
// ========================================

const WindowHeader = ({ title }) => (
  <div
    className="flex items-center justify-between
      px-3 py-2 sm:py-3
      bg-white/[0.045]
      border-b border-white/10"
  >
    <div className="flex items-center gap-1.5">
      {["#FF7959", "#A78BFA", "#C6FF00"].map(
        (color) => (
          <span
            key={color}
            style={{ backgroundColor: color }}
            className="size-1.5 sm:size-2
              rounded-full opacity-70"
          />
        )
      )}
    </div>

    <span
      className="text-[7px] sm:text-[9px]
        uppercase tracking-[0.18em]
        text-white/50"
    >
      {title}
    </span>
  </div>
);

// ========================================
// VECTOR DESIGN WORKSPACE
// ========================================

const GraphicDesign = () => (
  <motion.div
    initial={{
      opacity: 0,
      x: -70,
      rotate: -8,
      scale: 0.85,
    }}
    animate={{
      opacity: 1,
      x: 0,
      rotate: 4,
      scale: 1,
    }}
    transition={{
      duration: 0.5,
      delay: 0.12,
      ease,
    }}
    className="absolute left-[3%] top-[29%]
      w-[32%] h-[34%]
      overflow-hidden rounded-xl
      bg-[#141318]
      border border-white/25
      shadow-[0_20px_60px_#00000080]"
  >
    <WindowHeader title="Graphic Design" />

    <svg
      viewBox="0 0 300 200"
      className="w-full h-[85%]"
      fill="none"
    >
      {/* TOOLBAR */}

      <rect
        x="12"
        y="12"
        width="36"
        height="170"
        rx="7"
        fill="#24212D"
      />

      <rect
        x="17"
        y="17"
        width="26"
        height="26"
        rx="5"
        fill="#7951BE"
      />

      <path
        d="M25 23L25 36L29 32L34 37L37 34L31 29L37 28Z"
        fill="white"
      />

      {/* PEN TOOL */}

      <path
        d="M21 65L30 51L39 65L30 73Z"
        stroke="#D8D0E8"
        strokeWidth="1.5"
      />

      <circle cx="30" cy="63" r="2" fill="white" />

      {/* TEXT TOOL */}

      <text
        x="30"
        y="100"
        fill="#D8D0E8"
        fontSize="23"
        textAnchor="middle"
      >
        T
      </text>

      <rect
        x="22"
        y="116"
        width="16"
        height="16"
        stroke="#D8D0E8"
        strokeWidth="1.5"
      />

      <circle
        cx="30"
        cy="153"
        r="9"
        stroke="#D8D0E8"
        strokeWidth="1.5"
      />

      {/* DESIGN CANVAS */}

      <motion.g
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        style={{ transformOrigin: "175px 100px" }}
        transition={{
          duration: 0.5,
          delay: 0.3,
          ease,
        }}
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <rect
            key={index}
            x="165"
            y="28"
            width="20"
            height="144"
            fill="#F5F0E8"
            transform={`rotate(${index * 45} 175 100)`}
          />
        ))}
      </motion.g>

      {/* SELECTION BOX */}

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.2 }}
      >
        <rect
          x="98"
          y="23"
          width="154"
          height="154"
          stroke="#A78BFA"
          strokeWidth="1"
        />

        {[
          [98, 23],
          [175, 23],
          [252, 23],
          [98, 100],
          [252, 100],
          [98, 177],
          [175, 177],
          [252, 177],
        ].map(([x, y], index) => (
          <rect
            key={index}
            x={x - 3}
            y={y - 3}
            width="6"
            height="6"
            fill="white"
            stroke="#A78BFA"
          />
        ))}

        <path
          d="M98 100L150 80L210 115L252 100"
          stroke="#A78BFA"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
      </motion.g>
    </svg>
  </motion.div>
);

// ========================================
// 3D TORUS WIREFRAME
// ========================================

const Torus = () => {
  const project = (u, v) => {
    const major = 62;
    const minor = 24;

    const x = (major + minor * Math.cos(v)) * Math.cos(u);
    const y = (major + minor * Math.cos(v)) * Math.sin(u);
    const z = minor * Math.sin(v);

    const tilt = 0.85;

    const py =
      y * Math.cos(tilt) - z * Math.sin(tilt);

    return [150 + x, 100 + py];
  };

  const createPath = (fixed, direction) => {
    const points = Array.from(
      { length: 49 },
      (_, index) => {
        const angle = (index / 48) * Math.PI * 2;

        return direction === "u"
          ? project(fixed, angle)
          : project(angle, fixed);
      }
    );

    return (
      points
        .map(
          ([x, y], index) =>
            `${index === 0 ? "M" : "L"}${x.toFixed(
              2
            )} ${y.toFixed(2)}`
        )
        .join(" ") + "Z"
    );
  };

  return (
    <motion.g
      initial={{ rotate: -40, scale: 0.65 }}
      animate={{ rotate: 25, scale: 1 }}
      style={{ transformOrigin: "150px 100px" }}
      transition={{
        duration: 1.1,
        delay: 0.25,
        ease,
      }}
    >
      {Array.from({ length: 28 }).map((_, index) => (
        <path
          key={`u-${index}`}
          d={createPath(
            (index / 28) * Math.PI * 2,
            "u"
          )}
          stroke="#B99AFB"
          strokeWidth="0.75"
          opacity="0.75"
        />
      ))}

      {Array.from({ length: 15 }).map((_, index) => (
        <path
          key={`v-${index}`}
          d={createPath(
            (index / 15) * Math.PI * 2,
            "v"
          )}
          stroke="#D8C6FF"
          strokeWidth="0.8"
          opacity="0.65"
        />
      ))}
    </motion.g>
  );
};

// ========================================
// 3D MODELING WORKSPACE
// ========================================

const ModelingWorkspace = () => (
  <motion.div
    initial={{
      opacity: 0,
      x: 70,
      rotate: 8,
      scale: 0.85,
    }}
    animate={{
      opacity: 1,
      x: 0,
      rotate: -4,
      scale: 1,
    }}
    transition={{
      duration: 0.5,
      delay: 0.2,
      ease,
    }}
    className="absolute right-[3%] top-[28%]
      w-[32%] h-[35%]
      overflow-hidden rounded-xl
      border border-white/25
      bg-[#141318]
      shadow-[0_20px_60px_#00000080]"
  >
    <WindowHeader title="3D Modeling" />

    <svg
      viewBox="0 0 300 200"
      fill="none"
      className="w-full h-[85%]"
    >
      <defs>
        <radialGradient id="torusGlow">
          <stop
            offset="0%"
            stopColor="#A78BFA"
            stopOpacity=".25"
          />

          <stop
            offset="100%"
            stopColor="#A78BFA"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>

      <ellipse
        cx="150"
        cy="100"
        rx="125"
        ry="90"
        fill="url(#torusGlow)"
      />

      {/* PERSPECTIVE GRID */}

      {Array.from({ length: 12 }).map((_, index) => (
        <path
          key={index}
          d={`M150 120L${index * 55 - 150} 200`}
          stroke="white"
          strokeOpacity="0.08"
        />
      ))}

      {[135, 145, 160, 180, 198].map((y) => (
        <path
          key={y}
          d={`M0 ${y}H300`}
          stroke="white"
          strokeOpacity="0.08"
        />
      ))}

      {/* 3D AXIS */}

      <path
        d="M38 55V18"
        stroke="#70DF75"
        strokeWidth="2"
      />

      <path
        d="M38 55L68 70"
        stroke="#FF5555"
        strokeWidth="2"
      />

      <path
        d="M38 55L15 76"
        stroke="#448AFF"
        strokeWidth="2"
      />

      <circle cx="38" cy="55" r="3" fill="white" />

      <Torus />

      {/* MODELING TOOLBAR */}

      <rect
        x="262"
        y="20"
        width="28"
        height="155"
        rx="6"
        fill="#272330"
      />

      <g stroke="#D8D0E8" strokeWidth="1.5">
        <path d="M276 28V48M266 38H286" />

        <path d="M272 32L276 28L280 32" />

        <circle cx="276" cy="72" r="9" />

        <path
          d="M266 105L276 99L286 105V117L276 123L266 117Z"
        />

        <path d="M266 105L276 111L286 105M276 111V123" />

        <rect x="267" y="140" width="18" height="18" />

        <path d="M273 140V158M279 140V158M267 146H285M267 152H285" />
      </g>
    </svg>
  </motion.div>
);

// ========================================
// VIDEOGRAPHY CAMERA
// ========================================

const VideoCamera = () => (
  <motion.div
    initial={{ opacity: 0, x: -45, y: 30 }}
    animate={{ opacity: 1, x: 0, y: 0 }}
    transition={{
      duration: 0.5,
      delay: 0.35,
      ease,
    }}
    className="absolute bottom-[8%] left-[1%]
      w-[24%] z-10"
  >
    <svg viewBox="0 0 280 190" fill="none">
      <defs>
        <linearGradient
          id="cameraBody"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#56505F" />
          <stop offset="50%" stopColor="#24212B" />
          <stop offset="100%" stopColor="#101014" />
        </linearGradient>

        <radialGradient id="cameraLens">
          <stop offset="0%" stopColor="#E6C9FF" />
          <stop offset="20%" stopColor="#9D54FF" />
          <stop offset="55%" stopColor="#4C2380" />
          <stop offset="100%" stopColor="#101014" />
        </radialGradient>
      </defs>

      {/* CAMERA SHADOW */}

      <ellipse
        cx="140"
        cy="168"
        rx="110"
        ry="12"
        fill="#A78BFA"
        opacity=".1"
      />

      {/* CAMERA BODY */}

      <rect
        x="20"
        y="62"
        width="150"
        height="91"
        rx="12"
        fill="url(#cameraBody)"
        stroke="#706779"
      />

      <rect
        x="35"
        y="75"
        width="76"
        height="55"
        rx="5"
        fill="#101014"
        stroke="#4A4352"
      />

      <rect
        x="42"
        y="82"
        width="62"
        height="41"
        rx="3"
        fill="#211D2A"
      />

      {/* TOP HANDLE */}

      <path
        d="M45 62V40Q45 30 55 30H125Q135 30 135 40V62"
        stroke="#4B4653"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* MICROPHONE */}

      <rect
        x="78"
        y="17"
        width="102"
        height="25"
        rx="12"
        fill="#302D37"
        stroke="#5C5665"
      />

      <rect
        x="145"
        y="17"
        width="35"
        height="25"
        rx="12"
        fill="#1D1B22"
      />

      {/* LENS BODY */}

      <path
        d="M152 76L216 65V151L152 140Z"
        fill="url(#cameraBody)"
        stroke="#625B70"
      />

      {[164, 174, 184, 194].map((x) => (
        <path
          key={x}
          d={`M${x} 76V141`}
          stroke="#0D0D10"
          strokeWidth="4"
        />
      ))}

      <ellipse
        cx="220"
        cy="108"
        rx="39"
        ry="46"
        fill="#141218"
        stroke="#777080"
        strokeWidth="3"
      />

      <ellipse
        cx="220"
        cy="108"
        rx="30"
        ry="36"
        fill="#21182D"
        stroke="#51415F"
      />

      <ellipse
        cx="220"
        cy="108"
        rx="23"
        ry="28"
        fill="url(#cameraLens)"
      />

      {/* LENS REFLECTION */}

      <motion.ellipse
        cx="212"
        cy="97"
        rx="8"
        ry="12"
        fill="#E1C6FF"
        animate={{ opacity: [0.2, 0.9, 0.3] }}
        transition={{ duration: 0.8 }}
      />

      {/* RECORD LIGHT */}

      <motion.circle
        cx="130"
        cy="76"
        r="3.5"
        fill="#FF5555"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 0.7 }}
      />
    </svg>
  </motion.div>
);

// ========================================
// VIDEO EDITING TIMELINE
// ========================================

const EditingTimeline = () => (
  <motion.div
    initial={{ opacity: 0, y: 65, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{
      duration: 0.45,
      delay: 0.3,
      ease,
    }}
    className="absolute bottom-[3%] left-[26%]
      w-[51%]
      overflow-hidden rounded-xl
      bg-[#15131C]
      border border-white/25
      shadow-[0_10px_50px_#A78BFA20]"
  >
    <WindowHeader title="Video Editing & Motion" />

    <svg
      viewBox="0 0 540 150"
      fill="none"
      className="w-full"
    >
      <defs>
        <linearGradient id="clipGradient">
          <stop offset="0%" stopColor="#6440A0" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>

      {/* TIMELINE RULER */}

      {Array.from({ length: 42 }).map((_, index) => (
        <path
          key={index}
          d={`M${75 + index * 11} 8V${
            index % 5 === 0 ? 18 : 13
          }`}
          stroke="white"
          strokeOpacity=".35"
        />
      ))}

      {/* TRACK CONTROLS */}

      {[27, 67, 107].map((y, index) => (
        <rect
          key={index}
          x="12"
          y={y}
          width="48"
          height="31"
          rx="5"
          fill="#272430"
        />
      ))}

      {/* VIDEO ICON */}

      <rect
        x="27"
        y="36"
        width="18"
        height="13"
        rx="2"
        stroke="#D5C9EB"
      />

      <path
        d="M31 36V49M41 36V49"
        stroke="#D5C9EB"
      />

      {/* MUSIC ICON */}

      <path
        d="M34 87V73L45 70V84"
        stroke="#D5C9EB"
        strokeWidth="2"
      />

      <ellipse cx="30" cy="88" rx="5" ry="3" fill="#D5C9EB" />

      <ellipse cx="41" cy="85" rx="5" ry="3" fill="#D5C9EB" />

      {/* AUDIO ICON */}

      {[0, 1, 2, 3, 4].map((index) => (
        <path
          key={index}
          d={`M${24 + index * 6} ${
            122 - (index % 3) * 4
          }v${8 + (index % 3) * 8}`}
          stroke="#D5C9EB"
          strokeWidth="2"
        />
      ))}

      {/* VIDEO CLIPS */}

      {[75, 225, 375].map((x, index) => (
        <motion.g
          key={index}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          style={{ transformOrigin: `${x}px 40px` }}
          transition={{
            duration: 0.3,
            delay: 0.45 + index * 0.08,
          }}
        >
          <rect
            x={x}
            y="26"
            width="142"
            height="34"
            rx="4"
            fill="#30283F"
            stroke="#6D548D"
          />

          {/* CINEMATIC THUMBNAILS */}

          <path
            d={`M${x + 3} 56L${x + 44} 33L${
              x + 80
            } 48L${x + 110} 31L${x + 139} 56Z`}
            fill="#A78BFA"
            opacity=".55"
          />

          <path
            d={`M${x + 3} 57L${x + 65} 43L${
              x + 105
            } 52L${x + 139} 40V57Z`}
            fill="#15131C"
          />
        </motion.g>
      ))}

      {/* MOTION GRAPHICS TRACK */}

      <motion.rect
        x="75"
        y="67"
        width="442"
        height="28"
        rx="4"
        fill="url(#clipGradient)"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        style={{ transformOrigin: "75px 80px" }}
        transition={{ duration: 0.45, delay: 0.45 }}
      />

      {/* KEYFRAMES */}

      {[110, 220, 330, 440].map((x, index) => (
        <motion.rect
          key={index}
          x={x}
          y="77"
          width="8"
          height="8"
          fill="#F5F0E8"
          transform={`rotate(45 ${x + 4} 81)`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.6 + index * 0.08,
          }}
        />
      ))}

      {/* AUDIO WAVEFORM */}

      <rect
        x="75"
        y="103"
        width="442"
        height="31"
        rx="4"
        fill="#282038"
      />

      {Array.from({ length: 145 }).map((_, index) => {
        const height =
          2 +
          Math.abs(
            Math.sin(index * 1.8) *
              Math.cos(index * 0.12)
          ) *
            22;

        return (
          <path
            key={index}
            d={`M${79 + index * 3} ${
              118 - height / 2
            }v${height}`}
            stroke="#B58AFF"
            strokeWidth="1.3"
          />
        );
      })}

      {/* MOVING PLAYHEAD */}

      <motion.g
        initial={{ x: 0 }}
        animate={{ x: 430 }}
        transition={{
          delay: 0.65,
          duration: 0.65,
          ease: "linear",
        }}
      >
        <path
          d="M78 8V142"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />

        <path
          d="M70 8H86L78 20Z"
          fill="#FFFFFF"
        />
      </motion.g>
    </svg>
  </motion.div>
);

// ========================================
// FILM STRIP
// ========================================

const FilmStrip = () => (
  <motion.div
    initial={{ opacity: 0, x: 60, rotate: 15 }}
    animate={{ opacity: 1, x: 0, rotate: -15 }}
    transition={{
      duration: 0.55,
      delay: 0.35,
      ease,
    }}
    className="absolute right-0 bottom-[10%]
      w-[24%]"
  >
    <svg viewBox="0 0 300 120" fill="none">
      <defs>
        <linearGradient id="filmGradient">
          <stop offset="0%" stopColor="#23163D" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#39235D" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="10"
        width="296"
        height="100"
        rx="7"
        fill="url(#filmGradient)"
        stroke="#A78BFA"
      />

      {/* FILM PERFORATIONS */}

      {Array.from({ length: 15 }).map((_, index) => (
        <g key={index}>
          <rect
            x={9 + index * 19}
            y="16"
            width="11"
            height="9"
            rx="2"
            fill="#101014"
          />

          <rect
            x={9 + index * 19}
            y="95"
            width="11"
            height="9"
            rx="2"
            fill="#101014"
          />
        </g>
      ))}

      {[10, 105, 200].map((x, index) => (
        <rect
          key={index}
          x={x}
          y="32"
          width="85"
          height="56"
          rx="3"
          fill="#21162F"
          fillOpacity=".55"
          stroke="#D6BFFF"
          strokeOpacity=".5"
        />
      ))}
    </svg>
  </motion.div>
);

// ========================================
// CONNECTING PATHS
// ========================================

const Connections = () => (
  <svg
    viewBox="0 0 1000 600"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full
      pointer-events-none"
    fill="none"
  >
    <defs>
      <linearGradient id="connectionGradient">
        <stop offset="0%" stopColor="#A78BFA" />
        <stop offset="50%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#A78BFA" />
      </linearGradient>
    </defs>

    {[
      "M500 110V300",
      "M220 270L500 300",
      "M780 270L500 300",
      "M500 300V480",
      "M150 480L500 300",
      "M850 480L500 300",
      "M100 300C100 -20 900 -20 900 300S100 620 100 300",
    ].map((path, index) => (
      <motion.path
        key={index}
        d={path}
        stroke="url(#connectionGradient)"
        strokeWidth={index === 6 ? 0.8 : 1.2}
        strokeOpacity={index === 6 ? 0.4 : 0.6}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          duration: 0.65,
          delay: 0.15 + index * 0.035,
          ease,
        }}
      />
    ))}

    {[
      [500, 110],
      [220, 270],
      [780, 270],
      [500, 480],
      [150, 480],
      [850, 480],
    ].map(([x, y], index) => (
      <motion.circle
        key={index}
        cx={x}
        cy={y}
        r="3"
        fill="#D8C6FF"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.45 + index * 0.05,
        }}
      />
    ))}
  </svg>
);

// ========================================
// CENTRAL PLAY BUTTON
// ========================================

const PlayButton = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.3 }}
    animate={{
      opacity: 1,
      scale: [0.3, 1, 1, 0.88, 1.12],
    }}
    transition={{
      duration: 1.1,
      delay: 0.2,
      times: [0, 0.3, 0.78, 0.9, 1],
      ease,
    }}
    className="absolute z-30
      top-[47%] left-1/2
      -translate-x-1/2 -translate-y-1/2

      w-[15%] aspect-[1.15]
      flex items-center justify-center

      rounded-xl sm:rounded-[28px]
      border-2 border-[#C7A4FF]
      bg-linear-to-br from-[#392350] to-[#17101F]

      shadow-[0_0_35px_#A78BFA80,inset_0_0_25px_#A78BFA35]"
  >
    <svg
      viewBox="0 0 60 60"
      className="w-[45%]"
      fill="none"
    >
      <path
        d="M19 10Q16 8 16 13V47Q16 52 21 49L48 33Q53 30 48 27Z"
        fill="#F5F0E8"
      />
    </svg>

    {/* CLICK RIPPLE */}

    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0, 0.8, 0],
        scale: [0.8, 1, 1.8],
      }}
      transition={{
        duration: 0.35,
        delay: 1.05,
      }}
      className="absolute inset-0
        rounded-[inherit]
        border-2 border-[#A78BFA]"
    />
  </motion.div>
);

// ========================================
// ANIMATED CURSOR
// ========================================

const CreativeCursor = () => (
  <motion.div
    initial={{
      opacity: 0,
      x: 100,
      y: 65,
    }}
    animate={{
      opacity: [0, 1, 1, 1],
      x: [100, 55, 0, 0],
      y: [65, 35, 0, 0],
      scale: [1, 1, 1, 0.85],
    }}
    transition={{
      duration: 0.6,
      delay: 0.55,
      ease,
    }}
    className="absolute z-40
      top-[50%] left-[54%]
      w-[5%]"
  >
    <svg viewBox="0 0 50 60" fill="none">
      <path
        d="M5 3L5 48L18 35L29 55L38 50L27 31L45 29Z"
        fill="#17131E"
        stroke="white"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>

    <motion.svg
      viewBox="0 0 60 60"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 1.5],
      }}
      transition={{
        duration: 0.3,
        delay: 1.05,
      }}
      className="absolute -top-[55%] -left-[55%]
        w-[130%]"
      fill="none"
      stroke="#D8C6FF"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M30 5V16M5 30H16M12 12L20 20M48 12L40 20" />
    </motion.svg>
  </motion.div>
);

// ========================================
// MAIN LOADER
// ========================================

const Loader = () => {
  const [visible, setVisible] = useState(true);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Opening creative portfolio"
          initial={false}
          exit={{
            opacity: 0,
            scale: 1.12,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[9999]
            flex items-center justify-center
            overflow-hidden isolate
            bg-[#0B0A0F] text-white"
        >
          {/* BACKGROUND GRID */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10

              [background-image:linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)]

              [background-size:80px_80px]"
          />

          {/* AMBIENT PURPLE GLOW */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10
              bg-[radial-gradient(ellipse_at_center,#A78BFA16,transparent_65%)]"
          />

          {/* DECORATIVE DOTS */}

          <div
            aria-hidden="true"
            className="absolute top-[8%] right-[5%]
              w-24 h-24 opacity-30

              [background-image:radial-gradient(circle,#A78BFA_1px,transparent_1px)]

              [background-size:12px_12px]"
          />

          <div
            aria-hidden="true"
            className="absolute bottom-[8%] left-[5%]
              w-24 h-24 opacity-20

              [background-image:radial-gradient(circle,#A78BFA_1px,transparent_1px)]

              [background-size:12px_12px]"
          />

          {/* CREATIVE WORKFLOW COMPOSITION */}

          <div
            aria-hidden="true"
            className="relative
              w-[96vw] max-w-[1350px]
              aspect-[16/10]
              max-h-[85svh]"
          >
            <Connections />

            <SoftwareDock />

            <GraphicDesign />

            <ModelingWorkspace />

            <VideoCamera />

            <FilmStrip />

            <EditingTimeline />

            <PlayButton />

            <CreativeCursor />
          </div>

          {/* FINAL LIGHT TRANSITION */}

          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.18, 0] }}
            transition={{
              delay: 1.1,
              duration: 0.25,
            }}
            className="absolute inset-0 z-50
              pointer-events-none
              bg-[#A78BFA]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;

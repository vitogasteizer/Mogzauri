import React from "react";
import { motion } from "motion/react";

export type KokoEmotion = "GREETING" | "THINKING" | "EXCITED" | "EATING" | "SLEEPING";

interface KokoCharacterProps {
  emotion: KokoEmotion;
  className?: string;
  size?: number | string;
  gender?: "boy" | "girl";
}

export default function KokoCharacter({ emotion, className = "", size = 150, gender = "boy" }: KokoCharacterProps) {
  // Variations based on the active state
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Background soft glow or shadow based on emotion */}
      <motion.div
        className="absolute inset-0 bg-amber-400/10 rounded-full blur-2xl"
        animate={{
          scale: emotion === "EXCITED" ? [1, 1.3, 1] : [1, 1.1, 1],
          opacity: emotion === "SLEEPING" ? 0.2 : 0.6,
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full select-none"
        animate={
          emotion === "EXCITED"
            ? { y: [0, -15, 0, -10, 0], rotate: [0, -2, 2, -2, 0] }
            : emotion === "GREETING"
            ? { y: [0, -3, 0], rotate: [0, 1, -1, 0] }
            : emotion === "SLEEPING"
            ? { scale: [1, 0.97, 1], y: [0, 2, 0] }
            : { y: [0, -2, 0] }
        }
        transition={{
          duration: emotion === "EXCITED" ? 1.2 : emotion === "SLEEPING" ? 4 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="45" ry="8" fill="rgba(31, 41, 55, 0.15)" />

        {/* Tail (behind body) */}
        <motion.path
          d="M 50 145 C 20 130, 10 90, 30 75 C 50 60, 65 95, 55 125"
          fill="#D97706" // Amber-600
          stroke="#78350F"
          strokeWidth="3"
          animate={
            emotion === "EXCITED"
              ? { rotate: [0, 25, -25, 0], x: [0, -5, 5, 0] }
              : emotion === "SLEEPING"
              ? { rotate: [0, 5, -5, 0] }
              : { rotate: [0, 12, -12, 0] }
          }
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "50px", originY: "145px" }}
        />
        {/* Striped tips on tail */}
        <path d="M 31 83 C 25 78, 28 73, 31 71 C 36 67, 39 80, 42 85" fill="#1F2937" opacity="0.3" />

        {/* Ears */}
        {/* Left Ear */}
        <motion.g
          animate={emotion === "EXCITED" ? { rotate: [0, -10, 5, 0] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
          style={{ originX: "60px", originY: "65px" }}
        >
          <path d="M 50 70 L 30 20 C 30 20, 55 15, 75 45 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 53 60 L 38 28 C 38 28, 54 26, 68 44 Z" fill="#FEE2E2" /> {/* Inner pink ear */}
        </motion.g>

        {/* Right Ear */}
        <motion.g
          animate={emotion === "EXCITED" ? { rotate: [0, 10, -5, 0] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
          style={{ originX: "140px", originY: "65px" }}
        >
          <path d="M 150 70 L 170 20 C 170 20, 145 15, 125 45 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 147 60 L 162 28 C 162 28, 146 26, 132 44 Z" fill="#FEE2E2" />
        </motion.g>

        {/* Large Main Body */}
        <ellipse cx="100" cy="120" rx="55" ry="48" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" />

        {/* Face circle (Creamy White cheeks) */}
        <path
          d="M 50 110 C 50 75, 150 75, 150 110 C 150 140, 125 150, 100 150 C 75 150, 50 140, 50 110 Z"
          fill="#FFFBEB" // Creamy yellow/white
          stroke="#78350F"
          strokeWidth="1.5"
        />

        {/* Cute Explorer Hat (Safari Hat) */}
        {emotion !== "SLEEPING" && (
          <g id="explorer-hat">
            {/* Crown of the hat */}
            <path d="M 68 55 C 68 25, 132 25, 132 55 Z" fill={gender === "girl" ? "#F472B6" : "#EAB308"} stroke="#78350F" strokeWidth="3" />
            {/* Hat band */}
            <path d="M 67 50 L 133 50 L 131 55 L 69 55 Z" fill={gender === "girl" ? "#BE185D" : "#A16207"} />
            {/* Hat brim */}
            <path d="M 50 56 C 80 50, 120 50, 150 56 C 160 58, 160 62, 145 61 C 115 59, 85 59, 55 61 C 40 62, 40 58, 50 56 Z" fill={gender === "girl" ? "#F9A8D4" : "#FACC15"} stroke="#78350F" strokeWidth="3" />
            {/* Badge on hat */}
            {gender === "girl" ? (
              <g id="flower-badge">
                <circle cx="100" cy="40" r="4.5" fill="#FDE047" stroke="#78350F" strokeWidth="1" />
                <circle cx="95" cy="40" r="2.5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
                <circle cx="105" cy="40" r="2.5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
                <circle cx="100" cy="35" r="2.5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
                <circle cx="100" cy="45" r="2.5" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
                <circle cx="100" cy="40" r="2" fill="#FACC15" />
              </g>
            ) : (
              <g id="compass-badge">
                <circle cx="100" cy="40" r="5" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1" />
                <line x1="100" y1="36" x2="100" y2="44" stroke="#EF4444" strokeWidth="1" />
                <line x1="96" y1="40" x2="104" y2="40" stroke="#EF4444" strokeWidth="1" />
              </g>
            )}
          </g>
        )}

        {/* Eyes */}
        {emotion === "SLEEPING" ? (
          // Sleepy closed eye lines
          <g>
            <path d="M 72 108 Q 80 115 88 108" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <path d="M 112 108 Q 120 115 128 108" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : emotion === "EXCITED" ? (
          // Happy arc-shaped stars or happy wedges
          <g>
            {/* Star Left Eye */}
            <path d="M 80 95 L 83 103 L 91 103 L 85 108 L 87 116 L 80 111 L 73 116 L 75 108 L 69 103 L 77 103 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
            {/* Star Right Eye */}
            <path d="M 120 95 L 123 103 L 131 103 L 125 108 L 127 116 L 120 111 L 113 116 L 115 108 L 109 103 L 117 103 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
          </g>
        ) : emotion === "THINKING" ? (
          // One eye looking up, one squeezing
          <g>
            {/* Left Eye looking up */}
            <circle cx="80" cy="106" r="8" fill="#1F2937" />
            <circle cx="82" cy="102" r="3" fill="white" />
            {/* Right eye curved brow squint */}
            <path d="M 112 108 Q 120 102 128 108" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : (
          // Standard cute cartoon eyes with sparkles
          <g>
            {/* Left Eye */}
            <circle cx="78" cy="108" r="9" fill="#1F2937" />
            <circle cx="76" cy="104" r="3.5" fill="white" /> {/* Sparkle 1 */}
            <circle cx="81" cy="110" r="1.5" fill="white" /> {/* Sparkle 2 */}

            {/* Right Eye */}
            <circle cx="122" cy="108" r="9" fill="#1F2937" />
            <circle cx="120" cy="104" r="3.5" fill="white" /> {/* Sparkle 1 */}
            <circle cx="125" cy="110" r="1.5" fill="white" /> {/* Sparkle 2 */}

            {gender === "girl" && (
              <g id="eyelashes" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none">
                {/* Left eye eyelashes */}
                <path d="M 69 105 Q 64 97 61 106" />
                <path d="M 72 101 Q 69 91 69 98" />
                {/* Right eye eyelashes */}
                <path d="M 131 105 Q 136 97 139 106" />
                <path d="M 128 101 Q 131 91 131 98" />
              </g>
            )}
          </g>
        )}

        {/* Pink Rosy Cheeks */}
        <circle cx="64" cy="118" r="6" fill="#FCA5A5" opacity="0.75" />
        <circle cx="136" cy="118" r="6" fill="#FCA5A5" opacity="0.75" />

        {/* Snout with small nose */}
        <ellipse cx="100" cy="118" rx="12" ry="7" fill="#FFF" stroke="#78350F" strokeWidth="1" />
        <polygon points="96,115 104,115 100,119" fill="#1F2937" />

        {/* Mouth */}
        {emotion === "SLEEPING" ? (
          // Cute little sleeping breath dot
          <circle cx="100" cy="126" r="2" fill="#78350F" />
        ) : emotion === "EXCITED" || emotion === "EATING" ? (
          // Large happy open mouth, showing tongue
          <g>
            <path d="M 94 123 Q 100 134 106 123" fill="#EF4444" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            {/* Tongue */}
            <path d="M 96 126 Q 100 131 104 126" fill="#FCA5A5" />
          </g>
        ) : emotion === "THINKING" ? (
          // Wavy thinking lip line
          <path d="M 94 125 Q 100 120 106 125" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        ) : (
          // Sweet cat-like smile
          <path d="M 94 123 Q 100 128 106 123" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        )}

        {/* Arms / Hands */}
        {/* Left Arm */}
        <motion.path
          d="M 50 125 C 25 125, 20 145, 45 145"
          fill="#D97706"
          stroke="#78350F"
          strokeWidth="3"
          strokeLinecap="round"
          animate={
            emotion === "GREETING"
              ? { rotate: [0, -40, 0, -40, 0], y: [0, -5, 0] }
              : emotion === "EXCITED"
              ? { y: [0, -10, 0], rotate: [0, -20, 0] }
              : {}
          }
          style={{ originX: "50px", originY: "125px" }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Right Arm */}
        <motion.path
          d="M 152 125 C 177 125, 180 145, 155 145"
          fill="#D97706"
          stroke="#78350F"
          strokeWidth="3"
          strokeLinecap="round"
          animate={
            emotion === "EXCITED"
              ? { y: [0, -10, 0], rotate: [0, 20, 0] }
              : emotion === "THINKING"
              ? { rotate: [0, -15, 0], y: [0, -2, 0] }
              : {}
          }
          style={{ originX: "152px", originY: "125px" }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Food item (shown if EATING) */}
        {emotion === "EATING" && (
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -2, 0] }}
            transition={{ duration: 0.3 }}
          >
            {/* Croissant / Snack overlay */}
            <path
              d="M 90 142 C 90 134, 110 134, 110 142 C 105 145, 95 145, 90 142 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Croissant folds */}
            <path d="M 94 142 C 95 138, 98 138, 99 142" stroke="#B45309" strokeWidth="1.5" fill="none" />
            <path d="M 101 142 C 102 138, 105 138, 106 142" stroke="#B45309" strokeWidth="1.5" fill="none" />
            {/* Tiny hearts */}
            <path d="M 85 125 L 87 127 L 89 125 C 91 123, 89 121, 87 123 C 85 121, 83 123, 85 125 Z" fill="#EF4444" />
            <path d="M 115 122 L 117 124 L 119 122 C 121 120, 119 118, 117 120 C 115 118, 113 120, 115 122 Z" fill="#EF4444" />
          </motion.g>
        )}

        {/* Legs / Feet */}
        <path d="M 65 165 C 65 178, 85 178, 85 165 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" />
        <path d="M 115 165 C 115 178, 135 178, 135 165 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" />
      </motion.svg>

      {/* Floating sleep Zzz bubble */}
      {emotion === "SLEEPING" && (
        <motion.div
          className="absolute right-0 top-4 font-mono text-amber-500 text-lg font-bold"
          animate={{
            y: [10, -15],
            x: [0, 5, -5],
            opacity: [0, 1, 0],
            scale: [0.6, 1.2, 0.8],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        >
          Zzz
        </motion.div>
      )}
    </div>
  );
}

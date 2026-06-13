import React, { useState } from "react";
import { motion } from "motion/react";
import { CONTINENTS, Continent } from "../data/countries";
import { Compass, Ship, Plane } from "lucide-react";

interface InteractiveWorldMapProps {
  onSelectContinent: (continentId: string) => void;
  selectedContinentId: string | null;
}

export default function InteractiveWorldMap({
  onSelectContinent,
  selectedContinentId,
}: InteractiveWorldMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Simplified friendly bento paths for the continents on a 1000x500 map canvas
  const continentPaths = [
    {
      id: "northamerica",
      name: "ჩრდილოეთ ამერიკა",
      // Big friendly rounded polygons mapping NA
      d: "M 80 80 L 180 60 L 260 90 L 250 160 L 200 230 L 150 250 L 175 180 L 130 190 L 110 130 Z",
      labelX: 170,
      labelY: 130,
      color: "fill-purple-200/90 stroke-purple-400 hover:fill-purple-300",
      activeColor: "fill-purple-400 stroke-purple-600 text-purple-900",
      emoji: "🇺🇸 🇨🇦",
    },
    {
      id: "southamerica",
      name: "სამხრეთ ამერიკა",
      // SA elongated drop polygon
      d: "M 180 240 L 240 250 L 290 310 L 240 440 L 210 460 L 200 390 L 170 300 Z",
      labelX: 230,
      labelY: 340,
      color: "fill-rose-200/90 stroke-rose-400 hover:fill-rose-300",
      activeColor: "fill-rose-400 stroke-rose-600 text-rose-900",
      emoji: "🇧🇷 🇦🇷",
    },
    {
      id: "europe",
      name: "ევროპა",
      // Centered top smaller organic shape
      d: "M 420 120 L 490 80 L 550 90 L 540 160 L 460 190 L 430 160 Z",
      labelX: 485,
      labelY: 130,
      color: "fill-blue-200/90 stroke-blue-400 hover:fill-blue-300",
      activeColor: "fill-blue-400 stroke-blue-600 text-blue-900",
      emoji: "🇬🇪 🇫🇷 🇮🇹",
    },
    {
      id: "africa",
      name: "აფრიკა",
      // Big center-south elephant ear shape
      d: "M 410 215 L 490 190 L 560 210 L 590 270 L 555 350 L 515 410 L 480 340 L 440 310 C 430 260, 400 240, 410 215 Z",
      labelX: 500,
      labelY: 280,
      color: "fill-emerald-200/90 stroke-emerald-400 hover:fill-emerald-300",
      activeColor: "fill-emerald-400 stroke-emerald-600 text-emerald-900",
      emoji: "🦁 🇪🇬 🇰🇪",
    },
    {
      id: "asia",
      name: "აზია",
      // Huge right upper shape
      d: "M 550 90 L 700 40 L 890 50 L 920 160 L 820 280 L 760 270 L 730 220 L 700 240 L 610 240 L 560 170 Z",
      labelX: 740,
      labelY: 140,
      color: "fill-amber-200/90 stroke-amber-400 hover:fill-amber-300",
      activeColor: "fill-amber-400 stroke-amber-600 text-amber-900",
      emoji: "🐼 🇯🇵",
    },
    {
      id: "australia",
      name: "ავსტრალია",
      // Small isolated island
      d: "M 780 340 L 860 330 L 900 380 L 840 420 L 790 390 Z",
      labelX: 840,
      labelY: 375,
      color: "fill-teal-200/90 stroke-teal-400 hover:fill-teal-300",
      activeColor: "fill-teal-400 stroke-teal-600 text-teal-900",
      emoji: "🦘 🐨",
    },
  ];

  return (
    <div className="w-full bg-sky-50/50 border border-sky-100 rounded-3xl p-4 md:p-6 shadow-sm overflow-hidden relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
        <div>
          <h3 className="text-xl font-sans font-bold text-sky-900 inline-flex items-center gap-2">
            <Compass className="w-5 h-5 text-sky-500 animate-spin-slow" />
            აირჩიე კონტინენტი რუკაზე
          </h3>
          <p className="text-xs text-sky-600 font-sans mt-0.5">
            დააწკაპუნე ფერად ადგილს და წადი სამოგზაუროდ!
          </p>
        </div>

        {/* Selected continent badge or helper */}
        <div className="h-8 flex items-center">
          {selectedContinentId ? (
            <span className="bg-amber-100 text-amber-800 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 border border-amber-200 animate-bounce">
              {CONTINENTS[selectedContinentId]?.emoji} {CONTINENTS[selectedContinentId]?.nameKa} - არჩეულია!
            </span>
          ) : (
            <span className="text-gray-400 text-xs italic">
              ჯერ არაფერია არჩეული...
            </span>
          )}
        </div>
      </div>

      {/* Responsive Map Container */}
      <div className="relative w-full aspect-[2/1] bg-sky-50/70 rounded-2xl border border-sky-100/50 flex items-center justify-center overflow-hidden">
        {/* Animated ocean water lines styling decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <svg className="w-full h-full">
            <path d="M 300 120 Q 320 115 340 120" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M 680 310 Q 700 305 720 310" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M 150 380 Q 170 375 190 380" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        {/* Floating Ship */}
        <motion.div
          className="absolute text-sky-300 pointer-events-none"
          animate={{
            x: [350, 400, 350],
            y: [280, 290, 280],
            rotate: [-2, 4, -2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <Ship className="w-8 h-8 opacity-60" />
        </motion.div>

        {/* Flying Cartoon Airplane */}
        <motion.div
          className="absolute text-sky-200 pointer-events-none"
          animate={{
            x: [-100, 1100],
            y: [120, 60],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Plane className="w-6 h-6 rotate-12 opacity-80" />
        </motion.div>

        {/* Vector SVG Map */}
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full select-none"
          id="world-svg-map"
        >
          {/* Compass Rose illustration */}
          <g transform="translate(80, 420)" className="opacity-40">
            <circle cx="0" cy="0" r="30" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M 0 -35 L 5 -5 L 35 0 L 5 5 L 0 35 L -5 5 L -35 0 L -5 -5 Z" fill="#0284c7" />
            <circle cx="0" cy="0" r="4" fill="#fff" />
          </g>

          {/* Map Grid Lines */}
          <g opacity="0.08" stroke="#0284c7" strokeWidth="1">
            <line x1="0" y1="125" x2="1000" y2="125" />
            <line x1="0" y1="250" x2="1000" y2="250" />
            <line x1="0" y1="375" x2="1000" y2="375" />
            <line x1="200" y1="0" x2="200" y2="500" />
            <line x1="400" y1="0" x2="400" y2="500" />
            <line x1="600" y1="0" x2="600" y2="500" />
            <line x1="800" y1="0" x2="800" y2="500" />
          </g>

          {continentPaths.map((item) => {
            const isSelected = selectedContinentId === item.id;
            const isHovered = hoveredId === item.id;

            return (
              <g
                key={item.id}
                onClick={() => onSelectContinent(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
              >
                {/* Outer halo background glow on hover or selection */}
                <motion.path
                  d={item.d}
                  fill="transparent"
                  stroke={isSelected ? "#f59e0b" : "#38bdf8"}
                  strokeWidth={isSelected ? 10 : isHovered ? 6 : 0}
                  opacity={isSelected ? 0.4 : isHovered ? 0.3 : 0}
                  className="transition-all duration-300"
                />

                {/* Continent Body */}
                <path
                  d={item.d}
                  className={`transition-all duration-300 stroke-[3px] stroke-linejoin-round ${
                    isSelected ? item.activeColor : item.color
                  }`}
                  style={{ filter: isSelected ? "drop-shadow(0px 4px 10px rgba(0,0,0,0.15))" : "" }}
                />

                {/* Floating flag/character icons */}
                <text
                  x={item.labelX}
                  y={item.labelY - 26}
                  textAnchor="middle"
                  className="text-2xl transition-all pointer-events-none duration-300"
                  style={{
                    transform: isHovered || isSelected ? "scale(1.2)" : "scale(1)",
                    transformOrigin: `${item.labelX}px ${item.labelY}px`,
                  }}
                >
                  {isHovered ? CONTINENTS[item.id]?.emoji : item.emoji.split(" ")[0]}
                </text>

                {/* Continent Label Display */}
                <g className="pointer-events-none">
                  <rect
                    x={item.labelX - 80}
                    y={item.labelY - 14}
                    width="160"
                    height="28"
                    rx="14"
                    fill={isSelected ? "#f59e0b" : isHovered ? "#38bdf8" : "white"}
                    className="shadow-sm border border-gray-100 transition-all duration-300"
                  />
                  <text
                    x={item.labelX}
                    y={item.labelY + 4}
                    textAnchor="middle"
                    className={`font-sans font-bold text-xs pointer-events-none select-none transition-all duration-300 ${
                      isSelected || isHovered ? "fill-white" : "fill-slate-700"
                    }`}
                  >
                    {item.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Grid Quick Buttons for Continent selection (perfect fallback for smaller phones where details are hard to tap) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 md:mt-5">
        {Object.values(CONTINENTS).map((cont) => {
          const isSelected = selectedContinentId === cont.id;
          return (
            <button
              id={`btn-cont-${cont.id}`}
              key={cont.id}
              onClick={() => onSelectContinent(cont.id)}
              className={`flex items-center gap-2 p-2.5 rounded-2xl border text-sm font-bold transition-all duration-300 ${cont.color} ${
                isSelected ? "ring-4 ring-amber-400 scale-[1.03] shadow-md border-amber-400" : "shadow-sm"
              }`}
            >
              <span className="text-xl">{cont.emoji}</span>
              <span className="truncate">{cont.nameKa}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

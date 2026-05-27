import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Star, Milestone } from "lucide-react";
import { useAudio } from "../context/AudioContext";

interface Stage3ConstellationsProps {
  onNext: () => void;
}

interface StarNode {
  id: number;
  label: string;
  x: number; // percentage (0.0 to 1.0)
  y: number; // percentage (0.0 to 1.0)
}

// 10 stars outlining a beautiful heart
const CONSTELLATION_STARS: StarNode[] = [
  { id: 0, label: "Begin", x: 0.50, y: 0.35 },    // Top cleft
  { id: 1, label: "Hope", x: 0.34, y: 0.22 },     // Left lobe
  { id: 2, label: "Smile", x: 0.18, y: 0.28 },    // Left shoulder
  { id: 3, label: "Kindness", x: 0.14, y: 0.48 }, // Left high flank
  { id: 4, label: "Warmth", x: 0.28, y: 0.72 },   // Left low flank
  { id: 5, label: "Destiny", x: 0.50, y: 0.88 },  // Bottom peak
  { id: 6, label: "Trust", x: 0.72, y: 0.72 },    // Right low flank
  { id: 7, label: "Passion", x: 0.86, y: 0.48 },  // Right high flank
  { id: 8, label: "Inspiration", x: 0.82, y: 0.28 }, // Right shoulder
  { id: 9, label: "Devotion", x: 0.66, y: 0.22 },    // Right lobe
];

export default function Stage3Constellations({ onNext }: Stage3ConstellationsProps) {
  const { playSFX } = useAudio();
  const [visited, setVisited] = useState<number[]>([0]); // Start with cleft
  const [completed, setCompleted] = useState(false);

  const currentActiveStar = visited[visited.length - 1];
  // Next target index in sequence
  const nextTargetStar = completed ? -1 : (currentActiveStar + 1) % CONSTELLATION_STARS.length;

  const handleStarClick = (starId: number) => {
    if (completed) return;
    
    // Check if the user clicked the correct sequential star
    if (starId === nextTargetStar) {
      const updated = [...visited, starId];
      setVisited(updated);

      // If loop is closed (we click back the cleft at index 0 after finishing 9)
      if (updated.length === CONSTELLATION_STARS.length + 1) {
        console.log("DEBUG: Constellation heart successfully completed! completed state set to true.", { visited: updated });
        setCompleted(true);
        playSFX("stage-transition");
      } else {
        playSFX("constellations");
      }
    }
  };

  return (
    <div
      id="stage-3-container"
      className="relative w-full h-full bg-gradient-to-b from-[#09111e] via-[#142642] to-[#203147] flex flex-col justify-between overflow-y-auto no-scrollbar rounded-3xl border-2 border-[#5c7ea4]/30 p-5 md:p-6 select-none shadow-2xl"
    >
      {/* Hand-painted wash watercolor filter effect */}
      <div className="absolute inset-0 bg-[#000000]/15 pointer-events-none mix-blend-multiply" />

      {/* Floating starry dust background animations */}
      <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden">
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#f6ecd2] animate-pulse"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Interactive Stage Info Table */}
      <div className="z-10 bg-[#fdfbf6]/95 backdrop-blur-md rounded-2xl p-4 border border-[#9ab7c3] flex justify-between items-center w-full shadow-md text-[#2a3e56]">
        <div>
          <h2 className="font-serif font-black text-[#1c2e44] text-lg flex items-center gap-1.5">
            <Star className="text-[#c3922e] fill-[#ebd299]/30 animate-pulse" size={18} />
            Whispering Constellation
          </h2>
          <p className="font-serif text-xs text-[#51647e] italic">
            Click stars sequentially: <span className="text-[#c3922e] font-semibold">Cleft → Left → Peak → Right → Cleft</span>
          </p>
        </div>
        <div>
          <span className="font-display text-xs bg-[#e5ecd9] text-[#375f49] font-extrabold px-3 py-1.5 rounded-full border border-[#cbd9b5] shadow-sm">
            {completed ? "Connected! 🍀" : `Progress: ${visited.length} / 10`}
          </span>
        </div>
      </div>

      {/* Interactive Constellation SVG Render Field */}
      <div className="relative flex-1 w-full max-w-[80vw] md:max-w-[420px] aspect-square mx-auto my-3 pointer-events-auto">
        <svg id="constellation-starfield" className="absolute inset-0 w-full h-full pb-8">
          <defs>
            {/* Brilliant star glow filter */}
            <filter id="star-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Draw connecting glowing roads / lines */}
          {visited.map((starIndex, i) => {
            if (i === 0) return null;
            const fromStar = CONSTELLATION_STARS[visited[i - 1]];
            const toStar = CONSTELLATION_STARS[starIndex];
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${fromStar.x * 100}%`}
                y1={`${fromStar.y * 100}%`}
                x2={`${toStar.x * 100}%`}
                y2={`${toStar.y * 100}%`}
                stroke="#ebd299"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="drop-shadow-[0_0_6px_rgba(235,210,153,0.5)]"
              />
            );
          })}

          {/* Guide vector showing pointer indicator direction */}
          {!completed && currentActiveStar !== null && (
            <line
              x1={`${CONSTELLATION_STARS[currentActiveStar].x * 100}%`}
              y1={`${CONSTELLATION_STARS[currentActiveStar].y * 100}%`}
              x2={`${CONSTELLATION_STARS[nextTargetStar].x * 100}%`}
              y2={`${CONSTELLATION_STARS[nextTargetStar].y * 100}%`}
              className="stroke-[#ebd299]/35 stroke-[1.5px]"
              style={{
                strokeDasharray: "6 6"
              }}
            />
          )}

          {/* Draw Star Vectors */}
          {CONSTELLATION_STARS.map((star) => {
            const isVisited = visited.includes(star.id);
            const isActive = star.id === currentActiveStar;
            const isTarget = star.id === nextTargetStar;

            return (
              <g
                key={`star-group-${star.id}`}
                className="cursor-pointer"
                onClick={() => handleStarClick(star.id)}
              >
                {/* Visual pulse for target node */}
                {isTarget && (
                  <circle
                    cx={`${star.x * 100}%`}
                    cy={`${star.y * 100}%`}
                    r="15"
                    className="fill-none stroke-[#ebd299] stroke-2 animate-ping opacity-60"
                  />
                )}

                {/* Interactive Star Center */}
                <circle
                  cx={`${star.x * 100}%`}
                  cy={`${star.y * 100}%`}
                  r={isVisited ? "8.5" : isTarget ? "10.5" : "6.5"}
                  filter={isVisited || isTarget ? "url(#star-glow)" : undefined}
                  className={`transition-all duration-300 ${
                    isActive
                      ? "fill-[#ebd299] stroke-[#ffffff] stroke-2"
                      : isVisited
                      ? "fill-[#ebd299] stroke-[#fcfaf4]/50 stroke-1.5"
                      : isTarget
                      ? "fill-[#c3922e] stroke-[#ffffff] stroke-2"
                      : "fill-[#4a6585]/55 stroke-[#5c7ea4]/30 hover:fill-[#5c7ea4]"
                  }`}
                />

                {/* Micro Label under star */}
                <text
                  x={`${star.x * 100}%`}
                  y={`${star.y * 100 + 4}%`}
                  textAnchor="middle"
                  className={`font-serif text-[10.5px] font-bold select-none tracking-wide pointer-events-none transition-colors duration-300 ${
                    isActive
                      ? "fill-[#ebd299]"
                      : isVisited
                      ? "fill-[#bfddea]"
                      : isTarget
                      ? "fill-[#ebd299] animate-pulse"
                      : "fill-[#7b8ea3]"
                  }`}
                >
                  {star.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Guided instructions popup */}
        <div className="absolute inset-x-0 bottom-4 text-center pointer-events-none">
          <AnimatePresence>
            {!completed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-block bg-[#fdfbf6]/90 backdrop-blur-md px-4 py-2 rounded-xl border border-[#ebd299] text-xs text-[#544333] font-serif shadow-sm pointer-events-auto"
              >
                Connect coordinate: <span className="text-[#c3922e] font-black">{CONSTELLATION_STARS[nextTargetStar]?.label}</span> 🍀
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-1.5 bg-[#375f49] text-[#fbf6eb] rounded-full px-5 py-2 text-xs font-serif font-bold shadow-xl border border-[#1b3528]"
              >
                <Sparkles size={13} className="text-[#ebd299] fill-[#ebd299]" />
                Perfect! The Celestine Heart is formed!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Panel Actions */}
      <div className="z-10 w-full flex flex-col items-center justify-center gap-3">
        <AnimatePresence>
          {completed ? (
            <div className="flex flex-col items-center gap-2">
              <span className="text-center font-sans font-bold text-xs text-amber-200 animate-pulse">
                ✨ Connection Complete! Tap below to advance:
              </span>
              <motion.button
                id="stage-3-next"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => {
                  console.log("DEBUG: Next button clicked explicitly. Navigating to stage 4.");
                  onNext();
                }}
                className="px-8 py-3.5 bg-[#ebd299] hover:bg-[#ebd299]/90 text-[#0f1d30] font-sans font-black rounded-full shadow-lg border border-[#ebd299]/50 cursor-pointer pointer-events-auto flex items-center gap-2 text-sm hover:shadow-xl hover:shadow-amber-900/30 transition-all transform hover:scale-105 mb-3"
              >
                Let's Enter the Antique Room <Sparkles size={16} className="text-[#375f49] fill-[#375f49]/20" />
              </motion.button>
            </div>
          ) : (
            <span className="text-center font-serif text-xs text-[#9cb4cc] font-medium italic">
              Line the coordinates to form the sky lantern heart.
            </span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cloud, Sparkles, Heart } from "lucide-react";
import { useAudio } from "../context/AudioContext";

interface Stage2CloudCollectorProps {
  onNext: () => void;
}

interface MemoryCloud {
  id: number;
  text: string;
  laneY: number;      // Fixed vertical lane to completely prevent overlap
  direction: "L2R" | "R2L" | "T2B"; // Diverse floating trajectories
  duration: number;   // Variable speeds (8s - 15s)
  bobDuration: number;
  scale: number;
  startX: number;     // Varied starting column
  collected: boolean;
}

const MEMORIES = [
  "Endless Laughs 😂",
  "Warm Cozy Hugs 🤗",
  "Late Conversations 🌌",
  "Shared Dreams 💖",
  "Deep Trust 🗝️",
  "Sweet Devotion 🌹",
];

// Well-spaced vertical lanes to prevent any overlap
const LANES = [14, 26, 38, 50, 62, 74];

export default function Stage2CloudCollector({ onNext }: Stage2CloudCollectorProps) {
  const { playSFX } = useAudio();
  const [clouds, setClouds] = useState<MemoryCloud[]>([]);
  const [lastCollected, setLastCollected] = useState<string | null>(null);

  // Initialize clouds at grid lanes
  useEffect(() => {
    const initialized: MemoryCloud[] = MEMORIES.map((text, index) => {
      // Alternate direction across L2R, R2L, T2B
      const directions: ("L2R" | "R2L" | "T2B")[] = ["L2R", "R2L", "T2B"];
      const direction = directions[index % 3];

      // Stagger start X positions based on lane to scatter completely
      const startX = 10 + (index * 15) % 80;

      // 8s to 15s speeds for diverse movement
      const duration = 9 + (index * 1.5) + Math.random() * 2;
      const bobDuration = 3.5 + Math.random() * 1.5;
      const scale = 0.95 + Math.random() * 0.15;

      return {
        id: index,
        text,
        laneY: LANES[index],
        direction,
        duration,
        bobDuration,
        scale,
        startX,
        collected: false,
      };
    });
    setClouds(initialized);
  }, []);

  const handleCloudClick = (id: number, text: string) => {
    playSFX("clouds");
    setClouds((prev) =>
      prev.map((c) => (c.id === id ? { ...c, collected: true } : c))
    );
    setLastCollected(text);
  };

  const remainingCount = clouds.filter((c) => !c.collected).length;
  // Finished when all initialized clouds have been collected
  const isFinished = clouds.length > 0 && remainingCount === 0;

  return (
    <div
      id="stage-2-container"
      className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#649eb8]/30 p-5 md:p-6 shadow-2xl select-none bg-gradient-to-b from-[#bfddea] via-[#f7ebd9] to-[#ebd2af]"
    >
      {/* Cumulative Ghibli sky puffy vapor background elements */}
      <div className="absolute inset-x-0 bottom-0 top-1/3 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_bottom,white_0%,transparent_60%)]" />

      {/* Header Info Panel */}
      <div className="z-10 bg-[#fdfbf6]/90 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-[#bfddeb] flex flex-row items-center justify-between w-full shadow-md text-[#37495f] gap-2 md:gap-4 select-none shrink-0">
        <div className="min-w-0 flex-1">
          <h2 className="font-serif font-black text-[#1e344e] text-sm md:text-lg flex items-center gap-1.5 md:gap-2 leading-snug">
            <Cloud className="text-[#649eb8] fill-white shrink-0" size={16} />
            <span className="truncate">Cumulus Cloud Collector</span>
          </h2>
          <p className="font-serif text-[10px] md:text-xs text-[#526376] italic mt-0.5 truncate">
            Catch floating wisps to capture memories drifting in the wind.
          </p>
        </div>
        <div className="shrink-0">
          <div className="bg-[#fdf1ee] text-[#d68f86] border border-[#f5ded7] shadow-sm rounded-xl p-2.5 flex flex-col items-center justify-center leading-tight flex-shrink-0 min-w-[80px] select-none">
            <span className="font-display text-[9px] uppercase font-black tracking-widest text-[#d68f86]/90 whitespace-nowrap">Remaining</span>
            <span className="font-mono text-xs font-black text-[#d68f86] mt-0.5">{remainingCount}</span>
          </div>
        </div>
      </div>

      {/* Active Cloud Sky Area */}
      <div className="relative flex-1 w-full my-4">
        <AnimatePresence>
          {clouds.map(
            (cloud) =>
              !cloud.collected && (
                <motion.div
                  id={`cloud-${cloud.id}`}
                  key={cloud.id}
                  style={{
                    position: "absolute",
                    transformOrigin: "center center",
                  }}
                  /* Parent Motion animates the major drift path based on randomized direction */
                  initial={
                    cloud.direction === "L2R"
                      ? { left: "-35%", top: `${cloud.laneY}%` }
                      : cloud.direction === "R2L"
                      ? { left: "115%", top: `${cloud.laneY}%` }
                      : { left: `${cloud.startX}%`, top: "-25%" }
                  }
                  animate={
                    cloud.direction === "L2R"
                      ? { left: "115%" }
                      : cloud.direction === "R2L"
                      ? { left: "-35%" }
                      : { top: "115%" }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: cloud.duration,
                    ease: "linear",
                  }}
                  className="z-20 pointer-events-auto"
                >
                  {/* Steam split and bright piercing light on exit */}
                  <motion.div
                    onClick={() => handleCloudClick(cloud.id, cloud.text)}
                    initial={{ scale: 0 }}
                    animate={{
                      scale: cloud.scale,
                      y: [0, -10, 0], // Gentle floaty vertical bobbing keyframe animation
                    }}
                    exit={{
                      scale: 1.6,
                      rotate: 10,
                      filter: "blur(14px)",
                      opacity: 0,
                      transition: { duration: 0.65, ease: "easeOut" }
                    }}
                    whileHover={{ scale: cloud.scale * 1.05 }}
                    transition={{
                      scale: { type: "spring", stiffness: 100, damping: 10 },
                      y: { repeat: Infinity, duration: cloud.bobDuration, ease: "easeInOut" },
                    }}
                    className="cursor-pointer p-4 bg-gradient-to-b from-white to-[#faf6ee] rounded-[90px_90px_70px_70px/70px_70px_80px_80px] shadow-[0_8px_20px_rgba(30,52,78,0.12),inset_0_-6px_0_rgba(191,221,234,0.45)] border-2 border-[#cbd9b5] flex items-center gap-2 max-w-[210px] select-none text-center relative overflow-hidden"
                  >
                    {/* Steam splitting background light ray guide */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/50 to-transparent opacity-0 z-0 pointer-events-none"
                      exit={{ opacity: 1, scaleY: 2.5 }}
                      transition={{ duration: 0.4 }}
                    />

                    <Cloud className="text-[#649eb8] fill-[#bfddea] shrink-0 z-10" size={18} />
                    {/* Cozy parchment look around memory captions */}
                    <div className="bg-[#fcfaf4] hover:bg-[#faf5ea] text-[#4a3b2c] font-serif font-semibold px-2 py-1 rounded-xl text-xs md:text-[13.5px] border border-[#dfd4c5] shadow-xs leading-none z-10">
                      {cloud.text}
                    </div>
                  </motion.div>
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Steam splitting / Light piercing visual feedback layout */}
        <AnimatePresence>
          {lastCollected && (
            <motion.div
              key={lastCollected}
              initial={{ scale: 0.7, opacity: 0, y: 10 }}
              animate={{ scale: [1, 1.1, 1], opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4 }}
              className="absolute inset-x-0 bottom-6 text-center pointer-events-none z-35"
            >
              <div className="inline-flex items-center gap-2 bg-[#375f49] text-[#fbf6eb] rounded-full px-5 py-2 text-xs font-serif font-bold shadow-lg border border-[#1b3528]">
                <Sparkles size={13} className="text-[#e3cca1] animate-spin-slow" /> Warmth Captured: "{lastCollected}"! 🍀
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Completion Overlay Ceremony */}
      <AnimatePresence>
        {isFinished && (
          <motion.div
            id="cloud-finished-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-40 bg-[#fbf6eb]/95 backdrop-blur-md flex flex-col justify-center items-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: [1, 1.02, 1], opacity: 1 }}
              transition={{
                scale: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
                opacity: { duration: 0.5 },
              }}
              className="max-w-md flex flex-col items-center gap-5"
            >
              <div className="w-14 h-14 bg-[#e5ecd9] border border-[#cbd9b5] rounded-2xl flex items-center justify-center text-[#375f49] shadow-inner">
                <Heart className="fill-[#d68f86] text-[#d68f86]" size={28} />
              </div>

              <div className="space-y-2">
                <h2 className="font-serif text-3xl md:text-3.5xl font-black text-[#372412] leading-tight">
                  Winds Gathered! 💨
                </h2>
                <p className="font-serif text-sm md:text-base text-[#615041] max-w-xs mx-auto leading-relaxed italic">
                  "Every vapor and nostalgic drift of our timeline has been kept safely in our ledger."
                </p>
              </div>

              <motion.button
                id="cloud-continue-button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onNext}
                className="px-8 py-3.5 bg-[#375f49] hover:bg-[#274838] text-[#fbf6eb] font-serif font-black text-[15px] rounded-full shadow-md border border-[#1b3528] cursor-pointer pointer-events-auto flex items-center gap-2"
              >
                Let us Gaze at the Stars <Sparkles size={16} className="text-[#e3cca1]" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Baseline Helper Status Indicator (hidden when finished) */}
      {!isFinished && (
        <div className="z-10 text-center font-serif text-xs text-[#544333] font-bold py-1.5 bg-[#faf6ee]/70 rounded-full border border-[#cbd9b5]">
          Gather each soft cumulative wisp to write down our chronicle.
        </div>
      )}
    </div>
  );
}

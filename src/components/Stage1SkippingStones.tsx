import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Info, Sparkles, Waves, Heart } from "lucide-react";
import { useAudio } from "../context/AudioContext";

interface Stage1SkippingStonesProps {
  onNext: () => void;
}

interface Stone {
  id: number;
  startX: number; // percentage (10 to 80)
  startY: number; // percentage (55 to 80)
  size: number;
  skipping: boolean;
  skipped: boolean;
  rot: number;
}

interface Ripple {
  id: number;
  xPercent: number;
  yPercent: number;
}

const SKIP_MILESTONES = [
  "A tiny spark... ✨",
  "A shared smile under the canopy. 🌸",
  "Warm handshakes & bright eyes! 💕",
  "Late night conversations that never end... ☎️",
  "A perfect heart-to-heart! ❤️",
];

export default function Stage1SkippingStones({ onNext }: Stage1SkippingStonesProps) {
  const { playSFX } = useAudio();
  const [clickCount, setClickCount] = useState(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [stones, setStones] = useState<Stone[]>([]);

  // Spawn visible stones on the water's lower shoreline during initialization
  useEffect(() => {
    const initialStones: Stone[] = Array.from({ length: 5 }).map((_, idx) => {
      const startX = 15 + idx * 16 + Math.random() * 5; // spaced across screen horizontally
      const startY = 68 + Math.random() * 12; // lower half water zone
      const size = 44 + Math.random() * 10;
      const rot = Math.random() * 45 - 22; // natural slanting rotation

      return {
        id: idx,
        startX,
        startY,
        size,
        skipping: false,
        skipped: false,
        rot,
      };
    });
    setStones(initialStones);
  }, []);

  // Spawn splash ripple at set coordinates
  const triggerSplash = (xPercent: number, yPercent: number) => {
    const newRippleId = Date.now() + Math.random();
    const newRipple: Ripple = { id: newRippleId, xPercent, yPercent };

    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple after splash animation finishes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRippleId));
    }, 1500);
  };

  const handleStoneClick = (stoneId: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering background random click

    const targetStone = stones.find((s) => s.id === stoneId);
    if (!targetStone || targetStone.skipping || targetStone.skipped) return;

    playSFX("stones");

    // 1. Mark as skipping and update score
    setStones((prev) =>
      prev.map((s) => (s.id === stoneId ? { ...s, skipping: true } : s))
    );
    setClickCount((prev) => Math.min(5, prev + 1));

    // 2. Schedule multiple diagonal splash ripples to represent skips
    const { startX, startY } = targetStone;

    // Bounce 1: Local splash immediately
    triggerSplash(startX, startY);

    // Bounce 2: Halfway hop (approx +9% right, -8% up)
    setTimeout(() => {
      triggerSplash(startX + 8, startY - 8);
    }, 350);

    // Bounce 3: Two-thirds hop (approx +17% right, -14% up)
    setTimeout(() => {
      triggerSplash(startX + 16, startY - 14);
    }, 700);

    // Bounce 4: Sinks (approx +24% right, -18% up)
    setTimeout(() => {
      triggerSplash(startX + 24, startY - 18);
    }, 1050);

    // Complete skip sequence
    setTimeout(() => {
      setStones((prev) =>
        prev.map((s) => (s.id === stoneId ? { ...s, skipping: false, skipped: true } : s))
      );
    }, 1250);
  };

  return (
    <div
      id="stage-1-container"
      className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#1f4f5f]/40 p-5 md:p-6 select-none bg-gradient-to-b from-[#4c8a9e]/80 via-[#2f6072]/90 to-[#1c3e4a]"
    >
      {/* Light glimmering water grid gradient overlay */}
      <div className="absolute inset-0 bg-[#bfddea]/10 pointer-events-none mix-blend-overlay" />

      {/* Floating water ripples decorative lines with Joe Hisaishi dreamy timing */}
      <div className="absolute top-1/4 left-10 right-10 h-[2px] bg-[#649eb8]/20 blur-[1px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-5 right-12 h-[2px] bg-[#bfddea]/15 blur-[1.5px] pointer-events-none animate-pulse" style={{ animationDelay: "2s" }} />
      <div className="absolute top-3/4 left-8 right-8 h-[2px] bg-[#649eb8]/25 blur-[1px] pointer-events-none animate-pulse" style={{ animationDelay: "4s" }} />

      {/* Top Header Section */}
      <div className="z-10 bg-[#fdfbf6]/90 backdrop-blur-md rounded-2xl p-4 border border-[#c1d1d6] flex justify-between items-center w-full shadow-md text-[#2f4a56]">
        <div>
          <h2 className="font-serif font-black text-[#224452] text-lg flex items-center gap-2">
            <Waves className="text-[#3b7489]" size={20} />
            Skipping Stones on the Silent Lake
          </h2>
          <p className="font-serif text-xs text-[#546d78] italic">
            Click on each river rock to skip it across the water of memories.
          </p>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-display text-xs bg-[#e5ecd9] text-[#375f49] font-extrabold px-3 py-1.5 rounded-full border border-[#cbd9b5] shadow-sm uppercase tracking-wide">
            SKIPS: {clickCount} / 5
          </span>
        </div>
      </div>

      {/* Main active water container containing the stones state */}
      <div className="relative flex-1 w-full my-3">
        {/* Helper prompt when player has not skipped any stone */}
        {clickCount === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: [0.35, 0.65, 0.35], scale: 1 }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="flex flex-col items-center gap-1 text-[#bfddea]/60 font-serif"
            >
              <Waves size={30} className="stroke-[1.5]" />
              <span className="text-sm italic">Tap on a river stone to start skipping</span>
            </motion.div>
          </div>
        )}

        {/* Dynamic Water Splash Ripples + Water Droplets Spray Physics */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <AnimatePresence>
            {ripples.map((ripple) => (
              <div
                key={ripple.id}
                className="absolute pointer-events-none"
                style={{ left: `${ripple.xPercent}%`, top: `${ripple.yPercent}%` }}
              >
                {/* Center Splash light */}
                <motion.div
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 1.3, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="w-3.5 h-3.5 -ml-1.5 -mt-1.5 rounded-full bg-white border-2 border-[#bfddea]/80"
                />
                
                {/* Outer expansion ripple ring 1 */}
                <motion.div
                  initial={{ scale: 0.1, opacity: 0.9 }}
                  animate={{ scale: 5.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                  className="w-14 h-14 -ml-7 -mt-7 rounded-full border-2 border-[#bfddea]/60"
                />
                
                {/* Outer expansion ripple ring 2 */}
                <motion.div
                  initial={{ scale: 0.05, opacity: 0.6 }}
                  animate={{ scale: 8.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.15 }}
                  className="w-14 h-14 -ml-7 -mt-7 rounded-full border border-[#649eb8]/40"
                />

                {/* ADVANCED PARABOLIC WATER DROP SPLASH PHYSICS */}
                {[...Array(6)].map((_, dropIdx) => {
                  const angle = (dropIdx * 60) + (Math.random() * 20);
                  const radius = 25 + Math.random() * 25;
                  const rad = (angle * Math.PI) / 180;
                  const targetDx = Math.cos(rad) * radius;
                  const targetDy = Math.sin(rad) * radius - 20; // spray upward
                  return (
                    <motion.div
                      key={`droplet-${dropIdx}`}
                      initial={{ x: 0, y: 0, scale: 0.8, opacity: 1 }}
                      animate={{
                        x: [0, targetDx * 0.5, targetDx],
                        y: [0, targetDy - 20, targetDy + 15], // vertical gravity arc
                        scale: [0.8, 1.2, 0],
                        opacity: [1, 0.9, 0]
                      }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="absolute w-1.5 h-1.5 rounded-full bg-[#bfddea] border border-white shadow-sm"
                    />
                  );
                })}
              </div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic stones state array mapped cleanly and absolutely */}
        {stones.map(
          (stone) =>
            !stone.skipped && (
              <motion.div
                id={`stone-node-${stone.id}`}
                key={stone.id}
                onClick={(e) => handleStoneClick(stone.id, e)}
                style={{
                  position: "absolute",
                  transformOrigin: "center center",
                }}
                /* Animate skips trajectory in Ghibli gravity arcs */
                animate={
                  stone.skipping
                    ? {
                        left: [`${stone.startX}%`, `${stone.startX + 8}%`, `${stone.startX + 16}%`, `${stone.startX + 24}%`],
                        top: [
                          `${stone.startY}%`,
                          `${stone.startY - 12}%`,
                          `${stone.startY - 7}%`,
                          `${stone.startY - 18}%`,
                          `${stone.startY - 12}%`,
                          `${stone.startY - 20}%`,
                          `${stone.startY - 15}%`,
                          `${stone.startY + 22}%`, // sink under water
                        ],
                        scale: [1, 0.88, 0.75, 0.58, 0.38, 0],
                        opacity: [1, 1, 1, 1, 1, 0],
                      }
                    : {
                        left: `${stone.startX}%`,
                        top: `${stone.startY}%`,
                        rotate: stone.rot,
                      }
                }
                whileHover={!stone.skipping ? { scale: 1.1, filter: "brightness(1.05)" } : {}}
                transition={{
                  duration: 1.3,
                  ease: "easeInOut",
                }}
                className="z-30 pointer-events-auto cursor-pointer"
              >
                {/* Custom textured, watercolor clay-speckled river stone button */}
                <div
                  style={{ width: `${stone.size}px`, height: `${stone.size * 0.65}px` }}
                  className="rounded-[55%_55%_45%_45%] bg-gradient-to-br from-[#dfd4c5] via-[#b2a18d] to-[#7a6a57] border-2 border-[#efebd5] shadow-[0_5px_8px_rgba(0,0,0,0.25)] flex items-center justify-center relative overflow-hidden transition-shadow duration-300"
                >
                  <div className="absolute inset-0.5 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-[52%_52%_41%_41%]" />
                  <Heart className="text-[#fcf1ee] fill-[#d68f86]/40 stroke-[#d68f86]/50" size={12} />
                </div>
              </motion.div>
            )
        )}
      </div>

      {/* Visual representation of milestone progress messages */}
      <div className="z-10 w-full flex flex-col items-center gap-3">
        {clickCount > 0 && (
          <motion.div
            key={clickCount}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="px-4 py-2 bg-[#fdfbf6]/90 backdrop-blur-md rounded-2xl border border-[#cbd9b5] text-center max-w-xs shadow-md"
          >
            <p className="font-serif text-sm italic text-[#375f49] font-semibold">
              {SKIP_MILESTONES[clickCount - 1]}
            </p>
          </motion.div>
        )}

        {/* Proceed button enabled only after achieving 5 skips */}
        <div className="w-full h-14 flex items-center justify-center">
          <AnimatePresence>
            {clickCount >= 5 ? (
              <motion.button
                id="stage-1-next"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", damping: 15 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="px-8 py-3.5 bg-[#375f49] hover:bg-[#274838] text-[#fbf6eb] font-serif font-black rounded-full shadow-lg border border-[#1b3528] cursor-pointer pointer-events-auto flex items-center gap-2 text-sm md:text-base hover:shadow-xl shadow-[#274838]/20 transition-all transform hover:scale-103"
              >
                Let's Drift Upward <Sparkles size={16} className="text-[#e3cca1]" />
              </motion.button>
            ) : (
              <div className="text-center text-xs text-[#2b4b57] font-serif tracking-wide flex items-center gap-1.5 bg-[#fdfbf6]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#c1d1d6] shadow-sm">
                <Info size={13} className="text-[#3b7489]" />
                <span>Skip all {5 - clickCount} lakeside pebbles to rise above the forest canopy!</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

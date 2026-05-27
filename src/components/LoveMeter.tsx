import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STAGES } from "../types";
import { Sparkles, Heart } from "lucide-react";

interface LoveMeterProps {
  currentStage: number;
}

// Coordinate guides for nodes along our winding vine SVG (viewBox 0 0 600 100)
interface VineNode {
  stageNum: number;
  name: string;
  x: number;
  y: number;
  leafAngle: number;
}

const VINE_NODES: VineNode[] = [
  { stageNum: 0, name: "Good Job", x: 60, y: 50, leafAngle: -35 },
  { stageNum: 1, name: "Getting Close", x: 180, y: 40, leafAngle: 45 },
  { stageNum: 2, name: "Deep Bond", x: 300, y: 52, leafAngle: -25 },
  { stageNum: 3, name: "Destiny", x: 420, y: 42, leafAngle: 30 },
  { stageNum: 4, name: "Forever", x: 540, y: 50, leafAngle: -40 },
];

export default function LoveMeter({ currentStage }: LoveMeterProps) {
  const [isWaving, setIsWaving] = useState(false);

  // Trigger Hello Kitty wave animation on changes of stage
  useEffect(() => {
    setIsWaving(true);
    const timer = setTimeout(() => {
      setIsWaving(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, [currentStage]);

  const activeNode = VINE_NODES[currentStage] || VINE_NODES[0];
  const targetX = activeNode.x;
  const targetY = activeNode.y;

  // progress represents scale factor from 0.1 to 1.0 based on current stage complete density
  const progressRatio = (currentStage + 1) / STAGES.length;

  return (
    <div
      id="organic-love-meter"
      className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md rounded-none rounded-b-2xl border-b border-rose-100/80 p-2 md:p-3 shadow-md flex flex-col justify-center gap-1 overflow-visible transition-all min-h-[80px] md:min-h-[105px] h-auto py-3 md:py-4 shrink-0 animate-fade-in"
    >
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-amber-100/40 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[-50px] w-48 h-48 bg-rose-100/40 rounded-full blur-2xl pointer-events-none" />

      {/* Header Info Panel */}
      <div className="flex flex-row justify-between items-center gap-2 z-10 w-full select-none shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="p-0.5 md:p-1 bg-[#f3faf0] border border-emerald-100 rounded-lg text-emerald-700 shrink-0">
            <Heart className="fill-emerald-500 text-emerald-500 animate-pulse" size={12} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-black text-[#385e38] text-[9px] md:text-xs tracking-tight md:tracking-wide uppercase flex items-center gap-1.5 truncate">
              <span>Aura Vine Progress</span>
              <Sparkles className="text-amber-400 fill-amber-400 shrink-0" size={10} />
            </h3>
            <p className="font-sans text-[7px] md:text-[10px] text-stone-500 truncate hidden xs:block">
              Watch our affection vine bloom & climb!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2 bg-[#fdfafb] border border-rose-100/55 rounded-full px-1.5 py-0.5 md:px-3 md:py-1 shadow-sm shrink-0">
          <span className="font-mono text-[8px] md:text-xs font-bold text-rose-600">
            AFFINITY: {Math.round(progressRatio * 100)}%
          </span>
          <span className="text-stone-300 text-[9px]">|</span>
          <span className="font-mono text-[7px] md:text-[11px] text-stone-500 font-medium">
            Stage {currentStage + 1}/5
          </span>
        </div>
      </div>

      {/* Growing Vine SVG Container */}
      <div className="relative w-full overflow-hidden py-0.5 shrink-0 flex-shrink-0">
        <div className="w-full max-w-full aspect-[600/100] h-auto relative flex-shrink-0">
          <svg
            viewBox="0 0 600 100"
            className="w-full h-full overflow-visible max-w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* SVG Gird / Path definitions */}
            <defs>
              {/* Sage Green stem gradient */}
              <linearGradient id="sage-stem" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c2e7b9" />
                <stop offset="50%" stopColor="#86efac" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>

              {/* Inactive background wood path */}
              <linearGradient id="dormant-stem" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f3f4f6" />
                <stop offset="100%" stopColor="#e5e7eb" />
              </linearGradient>

              {/* Leaf shading */}
              <linearGradient id="leaf-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#86efac" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>

              {/* Dusty Rose bloom shading */}
              <linearGradient id="dusty-rose-petal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fecdd3" />
                <stop offset="60%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#be123c" />
              </linearGradient>

              {/* Gold core shading */}
              <linearGradient id="gold-core" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>

              {/* Soft neon foliage shadow filter */}
              <filter id="vine-shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#166534" floodOpacity="0.08" />
              </filter>
            </defs>

            {/* Base Background Dormant Gray Vine Path */}
            <path
              d="M 25,50 Q 120,25 210,55 T 390,45 T 575,50"
              fill="none"
              stroke="url(#dormant-stem)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Growing Romantic Sage Green Vine Path using Framer Motion ScaleX/PathLength */}
            <motion.path
              d="M 25,50 Q 120,25 210,55 T 390,45 T 575,50"
              fill="none"
              stroke="url(#sage-stem)"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#vine-shadow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progressRatio }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />

            {/* Render leaves and flowers sequentially along the vine */}
            {VINE_NODES.map((node) => {
              const isCompleted = node.stageNum < currentStage;
              const isCurrent = node.stageNum === currentStage;
              const isActive = isCompleted || isCurrent;

              return (
                <g key={node.stageNum} className="select-none">
                  {/* Sprouting leaf path on the side of the branch */}
                  <motion.g
                    transform={`translate(${node.x - 12}, ${node.y - 12}) rotate(${node.leafAngle})`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 80,
                      damping: 10,
                      delay: node.stageNum * 0.15,
                    }}
                  >
                    {/* Organic leaf design */}
                    <path
                      d="M 12,12 Q 2,-4 0,-12 Q 10,-8 12,-4 Z"
                      fill="url(#leaf-grad)"
                      className="drop-shadow-[0_1px_2px_rgba(21,128,61,0.2)]"
                    />
                  </motion.g>

                  {/* Blooming decorative Flower/Orb structure directly on the vine coordinates */}
                  <motion.g
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => {}}
                    className="cursor-default"
                  >
                    {/* Ring indicator for active node */}
                    {isCurrent && (
                      <motion.circle
                        r="14"
                        fill="none"
                        stroke="#f43f5e"
                        strokeWidth="1.5"
                        strokeDasharray="3 3 animate-spin"
                        animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      />
                    )}

                    {/* Flower Petals Layer (dusty rose/gold) */}
                    <motion.g
                      initial={{ scale: 0.3, rotate: -45 }}
                      animate={
                        isCompleted
                          ? { scale: 1, rotate: 0 } // fully bloomed
                          : isCurrent
                          ? { scale: 1.15, rotate: 12 } // fully active glowing
                          : { scale: 0.4, rotate: -45 } // dormant seed/bud
                      }
                      transition={{ type: "spring", stiffness: 100, damping: 12 }}
                    >
                      {/* Dormant branch nodes render simple tiny caps */}
                      {!isActive ? (
                        <circle r="4" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
                      ) : (
                        /* Beautiful bloomed petals */
                        <>
                          {/* Petal north */}
                          <circle cy="-5" r="4.5" fill="url(#dusty-rose-petal)" />
                          {/* Petal east */}
                          <circle cx="5" r="4.5" fill="url(#dusty-rose-petal)" />
                          {/* Petal south */}
                          <circle cy="5" r="4.5" fill="url(#dusty-rose-petal)" />
                          {/* Petal west */}
                          <circle cx="-5" r="4.5" fill="url(#dusty-rose-petal)" />
                          
                          {/* Beautiful Gold/Yellow flower core */}
                          <circle r="3.5" fill="url(#gold-core)" stroke="#fcf9f9" strokeWidth="0.8" />
                        </>
                      )}
                    </motion.g>

                    {/* Text labels styled underneath the node points with elegant pairing */}
                    <text
                      y="26"
                      textAnchor="middle"
                      style={{ fontSize: "9px" }}
                      className={`font-sans tracking-wide font-extrabold select-none transition-colors duration-300 ${
                        isCurrent
                          ? "fill-rose-600 font-black animate-pulse"
                          : isCompleted
                          ? "fill-[#456d45] font-semibold"
                          : "fill-stone-400"
                      }`}
                    >
                      {node.name}
                    </text>
                  </motion.g>
                </g>
              );
            })}

            {/* Hello Kitty Cozy Companion Traveling at the End/Active Node of Vine */}
            <motion.g
              animate={{
                x: targetX,
                y: targetY - 14, // Floating cozy companion layout placement
                rotate: isWaving ? [0, -18, 18, -18, 18, 0] : [0, -2, 2, -2, 2, 0],
                scale: isWaving ? [1, 1.28, 1] : 1
              }}
              transition={{
                x: { type: "spring", stiffness: 90, damping: 14 },
                y: { type: "spring", stiffness: 90, damping: 14 },
                rotate: isWaving
                  ? { repeat: 0, duration: 2.2, ease: "easeInOut" }
                  : { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
                scale: { duration: 0.7, ease: "easeInOut" }
              }}
              className="origin-bottom pointer-events-none"
            >
              {/* Cute Hello Kitty Speech Bubble when waving */}
              <AnimatePresence>
                {isWaving && (
                  <motion.g
                    initial={{ opacity: 0, y: -4, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", damping: 10 }}
                  >
                    {/* Cozy paper bubble */}
                    <rect x="-35" y="-38" width="70" height="20" rx="7" fill="#fdfbf6" stroke="#8a765d" strokeWidth="1.2" className="shadow-sm" />
                    <polygon points="-5,-18 5,-18 0,-13" fill="#fdfbf6" stroke="#8a765d" strokeWidth="1.2" />
                    <polygon points="-4,-18 4,-18 0,-14" fill="#fdfbf6" />
                    <text x="0" y="-25" textAnchor="middle" fill="#375f49" className="font-serif font-black text-[8px] tracking-wide">
                      Maow! 🌸
                    </text>
                  </motion.g>
                )}
              </AnimatePresence>

              {/* HELLO KITTY CHARCOAL PENCIL & WATERCOLOR VECTOR CHARACTER */}
              {/* Head Base Oval (soft watercolor paper felt) */}
              <ellipse cx="0" cy="0" rx="14" ry="11" fill="#fcfbf7" stroke="#4a3625" strokeWidth="1.5" />
              
              {/* Ears */}
              {/* Left ear */}
              <path d="M -11,-7 C -14,-14 -6,-14 -5,-8 Z" fill="#fcfbf7" stroke="#4a3625" strokeWidth="1.5" />
              {/* Right ear */}
              <path d="M 5,-8 C 6,-14 14,-14 11,-7 Z" fill="#fcfbf7" stroke="#4a3625" strokeWidth="1.5" />

              {/* Pastel Watercolor Bow on Left Ear (Viewer's Right Ear Side) */}
              <g transform="translate(6, -8)">
                {/* Center ribbon knot */}
                <circle cx="0" cy="0" r="2.8" fill="#c3565e" stroke="#4e2a2a" strokeWidth="0.8" />
                {/* Bow left loop */}
                <ellipse cx="-4.5" cy="-0.5" rx="3.5" ry="2.2" fill="#c3565e" stroke="#4e2a2a" strokeWidth="0.8" transform="rotate(-15 -4.5 -0.5)" />
                {/* Bow right loop */}
                <ellipse cx="4.5" cy="0.5" rx="3.5" ry="2.2" fill="#c3565e" stroke="#4e2a2a" strokeWidth="0.8" transform="rotate(15 4.5 0.5)" />
              </g>

              {/* Charcoal Eyes */}
              <ellipse cx="-4" cy="1" rx="1.2" ry="1.6" fill="#3d2c1f" />
              <ellipse cx="4" cy="1" rx="1.2" ry="1.6" fill="#3d2c1f" />

              {/* Soft canary saffron nose */}
              <ellipse cx="0" cy="3.5" rx="1.5" ry="1.0" fill="#ebd299" />

              {/* Whiskers (Crayon gray sketching) */}
              {/* Left Whiskers */}
              <line x1="-9" y1="1" x2="-14" y2="0.2" stroke="#4a3625" strokeWidth="1.0" />
              <line x1="-9" y1="3" x2="-15" y2="3.7" stroke="#4a3625" strokeWidth="1.0" />
              {/* Right Whiskers */}
              <line x1="9" y1="1" x2="14" y2="0.2" stroke="#4a3625" strokeWidth="1.0" />
              <line x1="9" y1="3" x2="15" y2="3.7" stroke="#4a3625" strokeWidth="1.0" />

              {/* Waving little sketch paws */}
              <motion.circle
                cx="-10"
                cy="7"
                r="3"
                fill="#fcfbf7"
                stroke="#4a3625"
                strokeWidth="1.0"
                animate={isWaving ? { y: [0, -3, 0] } : {}}
                transition={{ repeat: Infinity, duration: 0.4 }}
              />
              <motion.circle
                cx="10"
                cy="7"
                r="3"
                fill="#fcfbf7"
                stroke="#4a3625"
                strokeWidth="1.0"
                animate={isWaving ? { y: [0, -5, 0] } : {}}
                transition={{ repeat: Infinity, duration: 0.3 }}
              />
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}

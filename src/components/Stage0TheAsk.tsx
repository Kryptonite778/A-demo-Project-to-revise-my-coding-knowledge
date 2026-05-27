import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, Sparkles, AlertCircle } from "lucide-react";
import { useAudio } from "../context/AudioContext";

interface Stage0TheAskProps {
  onNext: () => void;
}

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
  scale: number;
  velocity: { x: number; y: number };
}

const NO_LABELS = [
  "No",
  "Are you sure?",
  "Think again! 💔",
  "Really?",
  "Pretty please? 🥺",
  "Don't do this to me!",
  "Change your mind? ✨",
  "Clicking this does not work!",
  "But we're meant to be!",
  "I'll buy you chocolates! 🍫",
  "Absolutely sure? 🤔",
  "You're Breaking My Heart",
  "You're Breaking My Heart",
];

export default function Stage0TheAsk({ onNext }: Stage0TheAskProps) {
  const [noIndex, setNoIndex] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const { playSFX } = useAudio();

  // Animation frame loop for physics-simulated hearts
  useEffect(() => {
    if (particles.length === 0) return;
    let animationFrameId: number;

    const updateParticles = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.velocity.x,
            y: p.y + p.velocity.y,
            velocity: {
              x: p.velocity.x * 0.96, // Air friction drag
              y: p.velocity.y * 0.96 + 0.16, // Gravity pull
            },
            scale: Math.max(0, p.scale - 0.016), // Fade & shrink
            rotation: p.rotation + p.velocity.x * 0.8, // Slow spin relative to motion strength
          }))
          .filter((p) => p.scale > 0)
      );
      animationFrameId = requestAnimationFrame(updateParticles);
    };

    animationFrameId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animationFrameId);
  }, [particles]);

  const handleYesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    // Sound effect
    try {
      playSFX("stones");
    } catch (err) {}

    // Track click coordinates or fallback to button center
    const rect = e.currentTarget.getBoundingClientRect();
    const startX = e.clientX || (rect.left + rect.width / 2);
    const startY = e.clientY || (rect.top + rect.height / 2);

    // Create custom multi-colored warm heart burst
    const colors = [
      "#f43f5e", // Rose
      "#ec4899", // Pink
      "#ff758f", // Bright hot-pink
      "#ff8fa3", // Pastel pink
      "#ff5c8a", // Soft rose pink
      "#fca5a5", // Peach pink
      "#fdba74", // Amber peach
    ];

    const newParticles: HeartParticle[] = [];
    const count = 40; // Satisfyingly dense explosion

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.3 - 0.15); // evenly distributed radial spray + raw randomness
      const speed = 4 + Math.random() * 9; // fast initial kick
      
      newParticles.push({
        id: Date.now() + i + Math.random(),
        x: startX,
        y: startY,
        size: 14 + Math.random() * 18,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        scale: 1,
        velocity: {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed,
        },
      });
    }

    setParticles(newParticles);

    // Wait for the glorious celebration burst before page turn
    setTimeout(() => {
      onNext();
    }, 1100);
  };

  const handleNoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Update label index (cycle through or stay at end)
    setNoIndex((prev) => (prev + 1) % NO_LABELS.length);
    
    // Scale up the Yes button
    setYesScale((prev) => Math.min(2.0, prev + 0.22)); // Cap the scale slightly to avoid extreme screen breakout, but still satisfyingly huge
  };

  return (
    <div
      id="stage-0-container"
      className="relative w-full h-full flex flex-col justify-center items-center overflow-hidden p-6 text-[#4a3e35]"
    >
      {/* Decorative botanical & wildflower background elements */}
      <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden">
        {/* Soft floating red heart-shaped seeds */}
        <Heart className="absolute top-12 left-12 text-[#d68f86] animate-float opacity-75" size={36} />
        <Heart className="absolute bottom-16 right-16 text-[#e3cca1] animate-float opacity-80" style={{ animationDelay: "2.5s" }} size={42} />
        <Sparkles className="absolute top-28 right-1/5 text-[#c3922e] animate-pulse-slow" size={20} />
        <Sparkles className="absolute bottom-28 left-1/5 text-[#5b876e] animate-pulse-slow" style={{ animationDelay: "1.2s" }} size={24} />
        
        {/* Dandelion fluff floating structures mimicking Princess Mononoke forest spirits */}
        <div className="absolute bottom-6 left-12 w-3 h-3 border border-[#71654e] rounded-full opacity-30 animate-ping" style={{ animationDelay: "0.5s" }}></div>
        <div className="absolute top-1/2 right-12 w-2 h-2 border border-[#71654e] rounded-full opacity-20 animate-ping" style={{ animationDelay: "1.8s" }}></div>
      </div>

      <div className="z-10 text-center max-w-lg flex flex-col items-center w-full bg-[#fdfbf6]/90 backdrop-blur-md p-8 rounded-3xl border-2 border-[#dfd2be] hand-drawn-border shadow-[0_8px_30px_rgba(124,98,60,0.06)] relative">
        
        {/* Flower design top accent */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="mb-5 p-3.5 bg-[#f5ecd9] rounded-2xl shadow-inner text-[#375f49] border border-[#d2c2a9]"
        >
          <Heart id="big-heart" className="fill-[#d68f86] text-[#d68f86]" size={28} />
        </motion.div>

        <motion.h1
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="font-serif text-3xl md:text-4.5xl font-black tracking-tight text-[#372412] mb-4 leading-tight"
        >
          Can I take you out <span className="text-[#375f49] underline decoration-[#c3922e]/40 decoration-wavy"> With me Hri</span>?
        </motion.h1>

        <motion.p
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-[#615041] text-base md:text-lg max-w-sm mx-auto leading-relaxed mb-4 italic"
        >
          A watercolor ledger of interactive Game Designed By Your Fren.
        </motion.p>

        {/* River-stone Buttons Container */}
        <motion.div 
          layout
          className="flex flex-col sm:flex-row items-center justify-center p-4 gap-5 w-full max-w-md min-h-[160px] z-20"
        >
          {/* Moss-Green River Stone Yes Button with custom natural shadow */}
          <motion.button
            layout
            id="yes-button"
            onClick={handleYesClick}
            animate={{ scale: yesScale }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="z-10 px-8 py-4 bg-[#375f49] hover:bg-[#274838] text-[#fbf6eb] font-serif font-black text-lg rounded-[220px_15px_180px_15px/15px_180px_15px_220px] shadow-[0_5px_0_#1b3528] active:translate-y-[5px] active:shadow-none hover:scale-105 border border-[#1b3528] cursor-pointer pointer-events-auto flex items-center justify-center gap-2 transition-all text-center select-none shrink-0"
          >
            <Sparkles size={16} className="text-[#e3cca1]" /> Yes, I will!
          </motion.button>

          {/* Silt-Brown River Stone No Button */}
          <motion.button
            layout
            id="no-button"
            onClick={handleNoClick}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="z-20 px-6 py-2.5 bg-[#dfd4c5] hover:bg-[#d5c7b3] border border-[#b2a490] text-[#544333] rounded-[15px_190px_20px_200px/200px_20px_190px_15px] font-serif font-bold text-sm shadow-[0_3.5px_0_#9a8c78] active:translate-y-[3.5px] active:shadow-none pointer-events-auto cursor-pointer whitespace-nowrap flex items-center justify-center gap-1 transition-colors select-none shrink-0"
          >
            {NO_LABELS[noIndex]}
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-[#5b876e] font-serif font-semibold tracking-wider flex items-center justify-center gap-1.5 pointer-events-none">
        <AlertCircle size={13} className="text-[#c3922e]" />
        <span>Look for the warm mossy stone, that is the path of destiny! 🍀</span>
      </div>

      {/* Celebratory heart particle burst container overlay */}
      <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
        {particles.map((p) => (
          <svg
            key={p.id}
            style={{
              position: "fixed",
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(${p.scale})`,
              color: p.color,
              fill: p.color,
              opacity: p.scale,
            }}
            className="drop-shadow-[0_2px_4px_rgba(244,63,94,0.3)] transition-transform duration-75"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>
    </div>
  );
}

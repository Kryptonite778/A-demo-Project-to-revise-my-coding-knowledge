import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Play, Pause } from "lucide-react";
import { useAudio } from "../context/AudioContext";

export default function AmbientMusicPlayer() {
  const { isMuted, setIsMuted, hasInteracted, startAmbientMusic } = useAudio();

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    startAmbientMusic();
    setIsMuted(!isMuted);
  };

  // Trigger audio automatic activation/resume on first click
  useEffect(() => {
    const handleFirstClick = () => {
      startAmbientMusic();
    };

    window.addEventListener("click", handleFirstClick);
    window.addEventListener("touchstart", handleFirstClick);
    return () => {
      window.removeEventListener("click", handleFirstClick);
      window.removeEventListener("touchstart", handleFirstClick);
    };
  }, [startAmbientMusic]);

  const isPlaying = !isMuted && hasInteracted;

  return (
    <div
      id="fixed-ambient-music-corner"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#faf6ee]/90 backdrop-blur-md border border-[#dfd6c3] shadow-md pointer-events-auto select-none transition-all duration-300 hover:scale-105"
    >
      {/* Equalizer animation indication */}
      <div className="flex items-end gap-0.5 h-3 w-3 px-0.5 shrink-0">
        {isPlaying ? (
          <>
            <motion.div
              animate={{ height: ["15%", "85%", "15%"] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 bg-[#375f49] rounded-full"
            />
            <motion.div
              animate={{ height: ["35%", "95%", "35%"] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
              className="w-0.5 bg-[#5b876e] rounded-full"
            />
            <motion.div
              animate={{ height: ["10%", "65%", "10%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="w-0.5 bg-[#83a992] rounded-full"
            />
          </>
        ) : (
          <>
            <div className="w-0.5 h-[15%] bg-stone-300 rounded-full" />
            <div className="w-0.5 h-[15%] bg-[#dfd6c3] rounded-full" />
            <div className="w-0.5 h-[15%] bg-stone-300 rounded-full" />
          </>
        )}
      </div>

      {/* Tiny Beautiful Button */}
      <button
        id="ambient-music-play-pause"
        onClick={togglePlayPause}
        className={`w-7 h-7 rounded-full transition-all flex items-center justify-center cursor-pointer pointer-events-auto shadow-xs ${
          isPlaying
            ? "bg-[#375f49] text-[#faf6ee] hover:bg-[#274838]"
            : "bg-[#efebe0] border border-[#dfd6c3] text-stone-600 hover:bg-[#dfd6c3] hover:text-stone-900"
        }`}
      >
        {isPlaying ? (
          <Pause size={10} className="fill-current text-[#faf6ee]" />
        ) : (
          <Play size={10} className="fill-current ml-0.5" />
        )}
      </button>
    </div>
  );
}

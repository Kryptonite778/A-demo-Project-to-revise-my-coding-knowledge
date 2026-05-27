import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Disc, Play, Pause } from "lucide-react";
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

  return (
    <div
      id="fixed-ambient-footer-music"
      className="fixed bottom-0 left-0 w-full z-50 bg-[#faf6ee]/95 backdrop-blur-md border-t border-[#dfd6c3] h-[52px] px-4 md:px-6 flex items-center justify-between select-none shadow-[0_-5px_20px_rgba(55,95,73,0.06)] pointer-events-auto"
    >
      {/* Track info without large album art or extra swap buttons */}
      <div className="flex items-center gap-2.5 min-w-0">
        <Disc
          size={14}
          className={!isMuted && hasInteracted ? "animate-spin text-[#375f49] shrink-0" : "text-stone-400 shrink-0"}
          style={{ animationDuration: "5s" }}
        />
        <div className="flex flex-col items-start leading-none min-w-0">
          <span className="font-display font-black text-[#372412] text-[10px] md:text-xs tracking-tight truncate">
            Moonlight Sonata 🎹
          </span>
          <span className="font-sans text-[8px] md:text-[9.5px] text-stone-500 truncate mt-0.5">
            Soothing Piano Theme
          </span>
        </div>
      </div>

      {/* Control Actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Dancing Equalizer (miniature feedback) */}
        <div className="flex items-end gap-0.5 h-3 w-4 px-0.5 shrink-0">
          {!isMuted && hasInteracted ? (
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

        {/* Play / Pause Toggle Button */}
        <button
          id="ambient-music-play-pause"
          onClick={togglePlayPause}
          className={`py-1 px-3 rounded-full transition-all text-[10px] md:text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer pointer-events-auto h-7 shadow-xs ${
            !isMuted && hasInteracted
              ? "bg-[#375f49] text-[#faf6ee] hover:bg-[#274838]"
              : "bg-[#efebe0] border border-[#dfd6c3] text-stone-600 hover:bg-[#dfd6c3] hover:text-stone-900"
          }`}
        >
          {!isMuted && hasInteracted ? (
            <>
              <Pause size={10} className="fill-current text-[#faf6ee] shrink-0" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play size={10} className="fill-current shrink-0" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

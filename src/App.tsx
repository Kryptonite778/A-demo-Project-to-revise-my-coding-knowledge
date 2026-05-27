import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STAGES } from "./types";
import Stage0TheAsk from "./components/Stage0TheAsk";
import Stage1SkippingStones from "./components/Stage1SkippingStones";
import Stage2CloudCollector from "./components/Stage2CloudCollector";
import Stage3Constellations from "./components/Stage3Constellations";
import Stage4FinalMessage from "./components/Stage4FinalMessage";
import LoveMeter from "./components/LoveMeter";
import AmbientMusicPlayer from "./components/AmbientMusicPlayer";
import { Heart, Waves, Cloud, Star, Mail, Sparkles } from "lucide-react";
import { useAudio } from "./context/AudioContext";

export default function App() {
  const [stage, setStage] = useState<number>(0);
  const [curtainState, setCurtainState] = useState<"idle" | "closing" | "opening">("idle");
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const { isMuted, playSFX, startAmbientMusic } = useAudio();

  const handleUserFirstInteraction = () => {
    startAmbientMusic();
  };

  const transitionToStage = (nextVal: number) => {
    if (nextVal === stage || isTransitioning) return;
    setIsTransitioning(true);
    setCurtainState("closing");
    playSFX("stage-transition");

    // Coordinate the state change right in the middle of curtains being closed
    setTimeout(() => {
      setStage(nextVal);
      setCurtainState("opening");

      setTimeout(() => {
        setCurtainState("idle");
        setIsTransitioning(false);
      }, 700);
    }, 650);
  };

  const handleNextStage = () => {
    const nextVal = Math.min(stage + 1, STAGES.length - 1);
    transitionToStage(nextVal);
  };

  const handleReset = () => {
    transitionToStage(0);
  };

  // Select milestone indicator icon for checkpoint headers
  const getStageBgClass = () => {
    switch (stage) {
      case 0:
        return "watercolor-wash-green";
      case 1:
        return "watercolor-wash-lake";
      case 2:
        return "watercolor-wash-sky";
      case 3:
        return "bg-gradient-to-b from-[#0a121f] via-[#15233c] to-[#253d5a]";
      case 4:
        return "watercolor-wash-cozy";
      default:
        return "watercolor-wash-green";
    }
  };

  const renderCurrentStage = () => {
    switch (stage) {
      case 0:
        return <Stage0TheAsk onNext={handleNextStage} />;
      case 1:
        return <Stage1SkippingStones onNext={handleNextStage} />;
      case 2:
        return <Stage2CloudCollector onNext={handleNextStage} />;
      case 3:
        return <Stage3Constellations onNext={handleNextStage} />;
      case 4:
        return <Stage4FinalMessage onReset={handleReset} />;
      default:
        return <Stage0TheAsk onNext={handleNextStage} />;
    }
  };

  return (
    <div
      id="main-applet-root"
      onClick={handleUserFirstInteraction}
      style={{ touchAction: "pan-y" }}
      className={`min-h-screen h-screen max-h-screen ${getStageBgClass()} text-[#4a3e35] font-serif flex flex-col relative overflow-hidden transition-all duration-1000`}
    >
      {/* Texture: Subtle rough watercolor paper overlay across entire viewport */}
      <div className="paper-grain-overlay" />

      {/* Floating wind petals and rustic particles */}
      <div className="absolute top-1/4 left-1/10 w-2.5 h-2.5 bg-rose-300 rounded-full opacity-35 blur-[0.5px] pointer-events-none animate-float"></div>
      <div className="absolute top-2/3 right-1/8 w-3 h-3 bg-amber-200 rounded-full opacity-30 blur-[0.5px] pointer-events-none animate-float" style={{ animationDelay: "2.5s" }}></div>
      <div className="absolute bottom-1/4 left-1/6 w-2 h-2 bg-emerald-200 rounded-full opacity-40 blur-[0.5px] pointer-events-none animate-float" style={{ animationDelay: "4s" }}></div>

      {/* Centralised Visual Love Meter */}
      <LoveMeter currentStage={stage} />

      {/* Minimal Footer Music Bar alignment at z-50 */}
      <AmbientMusicPlayer />

      {/* Global Mobile Containment Wrapper containing all game elements - mt matches height of progress bar */}
      <div className="w-full flex-grow flex flex-col justify-start items-center overflow-y-auto px-4 pt-4 md:pt-[24px] pb-[76px] relative z-10 no-scrollbar mt-[105px] md:mt-[135px]">
        <div className="w-full max-w-2xl flex flex-col gap-4 md:gap-6 select-none flex-grow">
          {/* Central Romantic App Header & Aesthetic Branding */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-[#fdfbf7] border border-[#e3cca1] rounded-full text-[#375f49] font-display text-[10px] md:text-xs font-bold tracking-widest uppercase mb-2 shadow-sm">
              <Sparkles size={11} className="animate-pulse text-[#c3922e]" /> A Whispering Wind Journey
            </div>
            <h1 className="font-serif text-2xl md:text-4xl font-extrabold tracking-tight text-[#372412] transition-colors leading-snug">
              {STAGES[stage].title}
            </h1>
            <p className="font-serif text-[11px] md:text-base text-[#7c634c] mt-1 max-w-md mx-auto leading-relaxed italic">
              "{STAGES[stage].subtitle}"
            </p>
          </div>

          {/* Main Stage Panel Container with motion layouts */}
          <div className="w-full relative flex-grow overflow-y-auto md:overflow-visible pb-2 min-h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 15, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.99 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
                className="w-full h-full"
              >
                {renderCurrentStage()}
              </motion.div>
            </AnimatePresence>
          </div>

        {/* Elegant Ghibli-themed Footer */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 mt-2 z-10 pt-3.5 border-t border-[#dfd4c5]/60">
          <div className="flex flex-col gap-0.5 items-center sm:items-start text-center sm:text-left">
            <span className="text-[11px] text-[#5b876e] uppercase font-bold tracking-wider font-display">Studio Ghibli Theme</span>
            <div className="flex gap-1.5 items-center">
              <div className="w-2 h-2 rounded-full bg-[#5b876e] animate-pulse"></div>
              <span className="text-[10px] text-[#71654e] font-serif italic">Step painted with hand-sketched lines</span>
            </div>
          </div>
          
          <div className="bg-[#fcfaf4]/90 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-[#e3cca1] shadow-sm flex items-center gap-4">
            <div className="flex -space-x-1.5">
              <div className="w-6 h-6 rounded-full bg-[#fcf1ee] border-2 border-white flex items-center justify-center text-xs shadow-sm">🌱</div>
              <div className="w-6 h-6 rounded-full bg-[#e5ecd9] border-2 border-white flex items-center justify-center text-xs shadow-sm">✨</div>
            </div>
            <p className="text-xs font-semibold text-[#544333] font-serif">
              {stage < 4 ? (
                <>Next: <span className="text-[#375f49] font-bold">{STAGES[stage + 1].name}</span></>
              ) : (
                <span className="text-[#375f49] font-bold">Forest Companion Achieved! 🍀</span>
              )}
            </p>
          </div>
        </div>

        {/* Global branding footer */}
        <div className="text-center text-[#908172] font-serif text-[10px] tracking-wider italic">
          Hand-painted watercolor canvas • Designed by Aiman • Inspired by Ghibli
        </div>
      </div>
    </div>

      {/* Elegant Theater Curtain SVG/Motion Overlay */}
      <AnimatePresence>
        {curtainState !== "idle" && (
          <div className="fixed inset-0 z-[100] pointer-events-none flex overflow-hidden">
            {/* Left Curtain */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={curtainState === "closing" ? { x: "0%" } : { x: "-100%" }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="w-1/2 h-full bg-[#375f49] relative flex flex-col justify-between p-8 border-r-4 border-[#e3cca1]/95 shadow-[15px_0_35px_rgba(0,0,0,0.55)] pointer-events-auto"
              style={{
                boxShadow: "inset -15px 0 25px rgba(0,0,0,0.25), 15px 0 35px rgba(0,0,0,0.45)",
                backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(0,0,0,0.08) 15px, rgba(0,0,0,0.08) 30px)"
              }}
            >
              {/* Golden Upper Curtain Trim */}
              <div className="absolute top-0 right-0 left-0 h-10 bg-gradient-to-b from-[#e3cca1]/40 to-transparent pointer-events-none" />
              <div className="absolute top-1/4 right-3 text-3xl opacity-35 select-none pointer-events-none">🍃</div>
              <div className="absolute bottom-1/4 left-5 text-3xl opacity-25 select-none pointer-events-none">🌸</div>
            </motion.div>

            {/* Right Curtain */}
            <motion.div
              initial={{ x: "100%" }}
              animate={curtainState === "closing" ? { x: "0%" } : { x: "100%" }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="w-1/2 h-full bg-[#375f49] relative flex flex-col justify-between p-8 border-l-4 border-[#e3cca1]/95 shadow-[-15px_0_35px_rgba(0,0,0,0.55)] pointer-events-auto"
              style={{
                boxShadow: "inset 15px 0 25px rgba(0,0,0,0.25), -15px 0 35px rgba(0,0,0,0.45)",
                backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(0,0,0,0.08) 15px, rgba(0,0,0,0.08) 30px)"
              }}
            >
              {/* Golden Upper Curtain Trim */}
              <div className="absolute top-0 right-0 left-0 h-10 bg-gradient-to-b from-[#e3cca1]/40 to-transparent pointer-events-none" />
              <div className="absolute top-1/3 left-3 text-3xl opacity-35 select-none pointer-events-none">🍃</div>
              <div className="absolute bottom-1/3 right-5 text-2xl opacity-25 select-none pointer-events-none">🍀</div>
            </motion.div>

            {/* Centered Golden Ghibli-Style Transition Crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
              animate={{ 
                opacity: curtainState === "closing" ? 1 : 0, 
                scale: curtainState === "closing" ? 1 : 0.4,
                rotate: curtainState === "closing" ? 0 : 30
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[110] flex flex-col items-center gap-2.5 select-none pointer-events-none"
            >
              <div className="w-24 h-24 rounded-full bg-[#faf6ee] border-4 border-[#e3cca1] shadow-2xl flex items-center justify-center relative">
                <Heart size={36} className="text-rose-500 fill-rose-500 animate-pulse" />
                <Sparkles size={22} className="text-amber-400 fill-amber-400 absolute -top-1.5 -right-1.5 animate-spin" style={{ animationDuration: "8s" }} />
                <div className="absolute -bottom-1 -left-1 text-xl">✨</div>
              </div>
              <span className="font-serif font-black text-[#faf6ee] text-[10px] tracking-widest uppercase bg-[#375f49] px-4 py-2 rounded-full border border-[#e3cca1] shadow-lg">
                Chasing Wind...
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

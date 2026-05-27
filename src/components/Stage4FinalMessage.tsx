import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, RotateCcw, Package, Gift, HeartHandshake, X, Maximize2, Minimize2, ChevronLeft, ChevronRight } from "lucide-react";
import { useAudio } from "../context/AudioContext";

interface Stage4FinalMessageProps {
  onReset: () => void;
}

interface MemoryItem {
  id: number;
  imageSrc: string;
  caption: string;
}

interface MemoryBox {
  id: number;
  title: string;
  themeColor: string;
  items: MemoryItem[];
}

const MEMORY_BOXES: MemoryBox[] = [
  {
    id: 1,
    title: "Our Early Days",
    themeColor: "from-amber-400 to-amber-600",
    items: [
      {
        id: 101,
        imageSrc:"https://i.imgur.com/X7DNPCh.jpeg" ,
        caption: "Who knew that a single 'hi' would lead me to you?",
      },
      {
        id: 102,
        imageSrc: "https://i.imgur.com/HUxJ1Op.jpeg",
        caption: "High above the crowd, listening to the legends play. That concert evening was where it all began.",
      },
      {
        id: 103,
        imageSrc: "https://i.imgur.com/RYsh0Lh.jpg",
        caption: "The math tutoring was top-tier. My performance? Lets just say I am better at making memories than solving equations.",
      },
      {
        id: 104,
        imageSrc: "https://i.imgur.com/Y2NCvss.jpg",
        caption: "She dared me to post we were 'engaged.' My mom and uncle took it way too seriously. Engagement prank: 10/10. Family panic: 100/10!.",
      },
      {
        id: 105,
        imageSrc: "https://i.imgur.com/kcgk6Sw.jpg",
        caption: "Her birthday, a gorgeous sharee, and a seat at Crimson Cup. She looked bored and annoyed, clearly wondering what kind of guy I was. I guess I am still 'that guy,' and shes still here.",
      },
      {
        id: 106,
        imageSrc: "https://i.imgur.com/7YnMxdD.jpg",
        caption: "And she joined Krypto Family",
      },
      {
        id: 107,
        imageSrc: "https://i.imgur.com/kkeI8ft.jpeg",
        caption: "Long before everyone knew about the DMK building roof, we were already up there.",
      },
      {
        id: 108,
        imageSrc: "https://i.imgur.com/ugPltPA.jpg",
        caption: "Mapping out every corner of IUB.",
      },

    ]
  },
  {
    id: 2,
    title: "Random Moments",
    themeColor: "from-indigo-500 to-purple-600",
    items: [
      {
        id: 201,
        imageSrc: "https://i.imgur.com/SCCsDFE.jpeg",
        caption: "The world was quiet, the air was cold, and we were wide awake to watch the mist lift.",
      },
      {
        id: 202,
        imageSrc: "https://i.imgur.com/wClYIQY.jpg",
        caption: "A banana is basically a tiny, natural nuclear battery because it contains radioactive potassium that releases energy, just like the stars do.",
      },
      {
        id: 203,
        imageSrc: "https://i.imgur.com/oJUXitD.jpg",
        caption: "Spending some quality times.",
      },
      {
        id: 204,
        imageSrc: "https://i.imgur.com/UBuT4Wg.jpg",
        caption: "She is cute and funny.",
      },
      {
        id: 205,
        imageSrc: "https://i.imgur.com/Q88CS80.jpg",
        caption: "Meow >_<",
      },
    ]
  },
  {
    id: 3,
    title: "Here and There",
    themeColor: "from-orange-400 to-rose-500",
    items: [
      {
        id: 301,
        imageSrc: "https://i.imgur.com/GbBdEgp.jpg",
        caption: "No tickets, just the door-side view and the wind rushing in.",
      },
      {
        id: 302,
        imageSrc: "https://i.imgur.com/1xOBQ8u.jpg",
        caption: "First-time momo experience, courtesy of the person who insisted I shouldn't leave without trying them.",
      },
      {
        id: 303,
        imageSrc: "https://i.imgur.com/NLybPiw.jpg",
        caption: "Littol times.",
      },
      {
        id: 304,
        imageSrc: "https://i.imgur.com/qrOt3FA.jpg",
        caption: "From the tea gardens of Srimangal to the hidden paths of Sylhet",
      },
      {
        id: 305,
        imageSrc: "https://i.imgur.com/RUOxagw.jpg",
        caption: "we traveled miles, but....",
      },
      {
        id: 306,
        imageSrc: "https://i.imgur.com/v9yxarA.jpg",
        caption: "the memories are the ones I am keeping.",
      },
    ]
  },
  {
    id: 4,
    title: "More of it",
    themeColor: "from-sky-400 to-indigo-600",
    items: [
      {
        id: 401,
        imageSrc: "https://i.imgur.com/JUqr7EI.jpg",
        caption: "90 minutes of football, but a lifetime of moments",
      },
      {
        id: 402,
        imageSrc: "https://i.imgur.com/oA6ljfA.jpg",
        caption: "My two favorites in one frame..",
      },
      {
        id: 403,
        imageSrc: "https://i.imgur.com/TYuXD0R.jpg",
        caption: "City of Stars, There is so much that I cant see.",
      },
    ]
  }
];

// Simple romantic confetti/heart dust helper
interface DustItem {
  id: number;
  x: number;
  delay: number;
  size: number;
  color: string;
}

const HEART_DUSTS: DustItem[] = Array.from({ length: 30 }).map((_, idx) => {
  const colors = [
    "text-rose-500",
    "text-pink-400",
    "text-rose-300",
    "text-amber-300",
    "text-red-400"
  ];
  return {
    id: idx,
    x: Math.random() * 100,
    delay: Math.random() * 4,
    size: 10 + Math.random() * 15,
    color: colors[Math.floor(Math.random() * colors.length)],
  };
});

export default function Stage4FinalMessage({ onReset }: Stage4FinalMessageProps) {
  const { playSFX } = useAudio();
  const [selectedBox, setSelectedBox] = useState<MemoryBox | null>(null);
  const [selectedBoxActiveIndex, setSelectedBoxActiveIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [openedBoxIds, setOpenedBoxIds] = useState<number[]>([]);
  const [showFinalProposal, setShowFinalProposal] = useState<boolean>(false);
  const [swirling, setSwirling] = useState<boolean>(false);
  const [swirledBox, setSwirledBox] = useState<MemoryBox | null>(null);

  const handleBoxClick = (box: MemoryBox) => {
    setSwirling(true);
    setSwirledBox(box);
    playSFX("stage-transition"); // Cozy chime unboxing hum

    setTimeout(() => {
      setSelectedBox(box);
      setSelectedBoxActiveIndex(0);
      setIsFullscreen(false);
      setSwirling(false);
      setSwirledBox(null);
      
      if (!openedBoxIds.includes(box.id)) {
        setOpenedBoxIds((prev) => [...prev, box.id]);
      }
    }, 900);
  };

  const handleCloseModal = () => {
    setSelectedBox(null);
    setIsFullscreen(false);
  };

  const handleNextImage = () => {
    if (!selectedBox) return;
    setSelectedBoxActiveIndex((prev) => (prev + 1) % selectedBox.items.length);
  };

  const handlePrevImage = () => {
    if (!selectedBox) return;
    setSelectedBoxActiveIndex((prev) => (prev - 1 + selectedBox.items.length) % selectedBox.items.length);
  };

  const remainingToOpen = MEMORY_BOXES.length - openedBoxIds.length;
  const isAllOpened = openedBoxIds.length === MEMORY_BOXES.length;

  return (
    <div
      id="stage-4-container"
      className="relative w-full h-full bg-[#fbf8f2]/90 backdrop-blur-md flex flex-col justify-between items-center overflow-hidden rounded-3xl border-2 border-[#8a765d] p-5 md:p-6 shadow-2xl select-none hand-drawn-border"
    >
      {/* Falling Sweet Heart Dust Particles */}
      <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden z-20">
        {HEART_DUSTS.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: -50, x: `${item.x}%`, opacity: 0, rotate: 0 }}
            animate={{
              y: 700,
              opacity: [0, 0.85, 0.85, 0],
              rotate: 360,
              x: [`${item.x}%`, `${item.x + (Math.sin(item.id) * 8)}%`],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              delay: item.delay,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              fontSize: `${item.size}px`,
            }}
            className={`${item.color} filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]`}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Decorative background sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <Sparkles className="absolute top-12 left-8 text-[#c3922e] animate-pulse" size={28} />
        <Sparkles className="absolute bottom-16 right-10 text-[#5b876e] animate-pulse" style={{ animationDelay: "1s" }} size={32} />
      </div>

      <AnimatePresence mode="wait">
        {!showFinalProposal ? (
          /* SECTION A: Memory Box Gallery Selection Grid */
          <motion.div
            key="boxes-gallery"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full h-full flex flex-col justify-between"
          >
            {/* Header Text */}
            <div className="text-center mt-1 z-10">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#fcf8f2] border border-[#d6cbbe] rounded-full text-[#375f49] font-display text-xs font-bold tracking-widest uppercase mb-1 shadow-sm">
                <HeartHandshake size={11} className="fill-[#375f49]" /> BOTANICAL MEMORY SHELF
              </span>
              <p className="font-serif text-sm text-[#615041] max-w-sm mx-auto leading-tight italic">
                A row of ancient lockets & wooden boxes. Unlock all {MEMORY_BOXES.length} logs to reveal the hidden scroll.
              </p>
              <div className="mt-2 text-xs font-display font-extrabold text-[#71542a] bg-[#ebd299]/20 backdrop-blur-sm shadow-sm inline-block px-3 py-1 rounded-full border border-[#ebd299]/50">
                CHESTS UNSEALED: {openedBoxIds.length} / {MEMORY_BOXES.length}
              </div>
            </div>

            {/* Boxes Grid Area */}
            <div className="grid grid-cols-2 gap-4 my-auto relative z-30 w-full px-2 max-h-[360px] overflow-y-auto no-scrollbar py-2">
              {MEMORY_BOXES.map((box) => {
                const isOpened = openedBoxIds.includes(box.id);

                return (
                  <motion.div
                    key={box.id}
                    id={`memory-box-${box.id}`}
                    onClick={() => handleBoxClick(box)}
                    className={`relative rounded-3xl border-2 transition-all cursor-pointer p-4 h-[125px] flex flex-col justify-center items-center select-none ${
                      isOpened
                        ? "bg-gradient-to-b from-[#ebd299] to-[#bf9e5a] border-[#8a6c32] text-[#453110] shadow-[0_2.5px_0_#8a6c32]"
                        : "bg-gradient-to-b from-[#8a613c] via-[#754e2c] to-[#4e3115] border-[#392410] text-[#fdf8ee] shadow-[0_4.5px_0_#2d1808]"
                    }`}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {/* Glowing outer aura for unopened boxes */}
                    {!isOpened && (
                      <div className="absolute inset-0 bg-[#ebd299]/10 rounded-3xl animate-pulse pointer-events-none" />
                    )}

                    <div className="flex flex-col items-center gap-1.5 text-center">
                      <motion.div
                        animate={!isOpened ? { scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] } : {}}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                        className={`p-2.5 rounded-2xl ${
                          isOpened ? "bg-[#faf6ee] text-[#8a6c32]" : "bg-[#2d1808] text-[#fbf1ee]"
                        }`}
                      >
                        {isOpened ? (
                          <Package size={22} className="stroke-[2]" />
                        ) : (
                          <Gift size={22} className="stroke-[2]" />
                        )}
                      </motion.div>
                      <span className="font-serif font-black text-xs tracking-tight leading-tight">
                        {box.title}
                      </span>
                      <span className="font-serif text-[9px] opacity-80 leading-none">
                        {isOpened ? "✓ Journal Complete" : "🎁 Unbox Log"}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Glowing Finale Trigger */}
            <div className="z-30 w-full flex flex-col items-center gap-2 mb-1">
              <AnimatePresence mode="wait">
                {isAllOpened ? (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0, y: 15 }}
                    animate={{ scale: [1, 1.02, 1], opacity: 1, y: 0 }}
                    transition={{
                      scale: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
                      opacity: { duration: 0.5 }
                    }}
                    id="trigger-final-letter"
                    onClick={() => setShowFinalProposal(true)}
                    className="px-8 py-3.5 bg-[#375f49] hover:bg-[#274838] border border-[#1c3628] text-[#fdf8ee] font-serif font-black text-sm rounded-full shadow-[0_4px_0_#1c3628] hover:translate-y-[1px] hover:shadow-[0_3px_0_#1c3628] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-2 leading-none cursor-pointer"
                  >
                    Reveal Sealed Scroll 💌 <Sparkles size={14} className="animate-spin-slow text-amber-200" />
                  </motion.button>
                ) : (
                  <div className="text-center font-serif text-[10.5px] italic text-[#7c634c] bg-[#fdfbf6]/90 border border-[#dfd4c5] px-4 py-1.5 rounded-full shadow-sm">
                    <span>Unlock all {remainingToOpen} more wooden chests to reveal the sealed scroll 🗝️</span>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* SECTION B: Final Heartfelt Emotive Proposal Overlay */
          <motion.div
            key="proposal-card"
            initial={{ scale: 0.85, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: -50 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="w-full bg-[#fdfbf6]/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-[#cbd9b5] flex flex-col justify-between items-center h-full relative overflow-hidden text-center z-45"
          >
            {/* Hearth Ivy Flap Accent */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#375f49] via-[#cbd9b5] to-[#375f49]" />

            <div className="flex justify-between items-center w-full mb-1">
              <Heart className="text-[#c3002f] fill-[#c3002f] animate-pulse" size={20} />
              <span className="font-serif text-[10px] tracking-widest text-[#8a765d] uppercase font-black">EST. FOREVER</span>
              <Sparkles className="text-[#ebd299] animate-spin-slow" size={16} />
            </div>

            <div className="my-auto space-y-3 px-2 max-h-[380px] overflow-y-auto no-scrollbar scroll-smooth">
              <h2 className="font-serif text-2xl md:text-3xl font-black text-[#22392c] tracking-tight leading-tight">
                To my ultimate favorite person... ❤️
              </h2>
              <div id="proposal-letter" className="font-serif text-[#4a3a2a] space-y-3.5 text-sm md:text-base leading-relaxed text-left pr-1 border-l-2 border-[#cbd9b5] pl-3">
                <p>
                  I was thinking about how wild it is that we’re here, talking right now. Think about it: our existence is the result of 13.8 billion years of cosmic accidents. From the first hydrogen atoms born in the Big Bang to the death of stars that forged the elements in our bodies, and an unbroken chain of life surviving against all odds for billions of years....
                </p>
                <p>
                  When you factor in the near-impossible biological lottery that led to us, the fact that our paths crossed at this exact moment feels less like a coincidence and more like a miracle. Out of everything that could have happened in the history of the universe.
                </p>
                <p className="italic font-bold text-[#2a4d3b] text-center text-base md:text-lg py-2.5 bg-[#e5ecd9]/50 rounded-xl border border-[#cbd9b5] shadow-sm leading-snug">
                  "The atoms aligned just right so that I could be here with you. Its pretty beautiful, isn't it? 💖"
                </p>
              </div>
            </div>

            {/* Signature Block */}
            <div className="flex flex-col items-center gap-1 mt-2">
              <div className="flex -space-x-1.5 justify-center">
                <div className="w-6 h-6 rounded-full bg-[#faedd2] border border-[#d3bb9c] flex items-center justify-center text-xs shadow-sm">🌹</div>
                <div className="w-6 h-6 rounded-full bg-[#e5ecd9] border border-[#cbd9b5] flex items-center justify-center text-xs shadow-sm">🍀</div>
              </div>
              <span className="font-serif text-[9px] uppercase tracking-wider text-[#8a765d]">Traced in the Moss & Stars</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic swirling Ghibli dust transition overlay */}
      <AnimatePresence>
        {swirling && swirledBox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex flex-col items-center justify-center select-none"
          >
            <div className="relative w-36 h-36">
              {[...Array(12)].map((_, i) => {
                const angle = (i * 30) * Math.PI / 180;
                return (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.1, x: 0, y: 0 }}
                    animate={{
                      scale: [0.3, 1.3, 0.4],
                      x: [0, Math.cos(angle) * 65, Math.cos(angle + Math.PI) * 110],
                      y: [0, Math.sin(angle) * 65, Math.sin(angle + Math.PI) * 110],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 0.9,
                      ease: "easeInOut",
                      delay: i * 0.04,
                      repeat: Infinity,
                    }}
                    className="absolute w-3.5 h-3.5 bg-gradient-to-tr from-[#ebd299] to-[#faedd2] text-[#8a6c32] rounded-full flex items-center justify-center text-[10px]"
                  >
                    ★
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.5, 0.8], opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-[#ebd299]/80 blur-[3px] shadow-[0_0_15px_#ebd299]"
              />
            </div>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-[#ebd299] font-serif font-bold text-xs tracking-widest mt-4 italic animate-pulse"
            >
              Unlocking physical journal...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POPUP MODAL COMPONENT (INTERACTIVE POLAROID VIEWER) */}
      <AnimatePresence>
        {selectedBox && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            id="gallery-modal-overlay"
            className="absolute inset-0 bg-[#fbf8f2] border-2 border-[#816c52] z-45 flex flex-col justify-between p-4 rounded-3xl shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center w-full z-10 pb-1.5 border-b border-[#dfd4c5]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#ebd299]/30 rounded-full border border-[#cbd9b5] flex items-center justify-center text-xs">
                  🍀
                </div>
                <div>
                  <h3 className="font-serif text-sm font-black text-[#2a4d3b] tracking-tight leading-none mb-0.5">
                    {selectedBox.title}
                  </h3>
                  <p className="font-serif text-[10px] text-[#8a765d]">
                    Photo log {selectedBoxActiveIndex + 1} of {selectedBox.items.length}
                  </p>
                </div>
              </div>
              <button
                id="close-gallery-modal"
                onClick={handleCloseModal}
                className="w-7 h-7 rounded-full bg-[#faedd2] border border-[#cbd9b5] text-[#544333] flex items-center justify-center hover:bg-[#ebd299] transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Main Image Film Viewer Area - Styled as a Physical Polaroid */}
            <div className="relative flex-1 w-full my-auto flex flex-col justify-center items-center py-2 select-none">
              
              {/* Polaroid Frame */}
              <div className="bg-white border border-[#dfd4c5] p-3 shadow-md pb-12 rotate-[1deg] hover:rotate-0 transition-transform duration-300 w-full max-w-[280px] h-[260px] md:h-[280px] relative rounded-sm bg-radial from-[#ffffff] to-[#faf8f5]">
                
                {/* Physical pin needle on top */}
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3.5 h-3.5 bg-rose-700 rounded-full border border-white shadow-xs z-25 opacity-80" />

                <div className="w-full h-full relative overflow-hidden bg-stone-100 rounded-sm">
                  {/* Image Transition Engine */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedBox.items[selectedBoxActiveIndex].id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="w-full h-full"
                    >
                      <Image
                        src={selectedBox.items[selectedBoxActiveIndex].imageSrc}
                        alt="Polaroid detail photo"
                        fill
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Polaroid Bottom Lip Handwritten Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0.5 h-11 flex items-center justify-center px-3 text-center">
                  <p className="font-serif text-[10px] leading-tight font-black italic text-[#4e3419] tracking-tight line-clamp-2">
                    {selectedBox.items[selectedBoxActiveIndex].caption}
                  </p>
                </div>

                {/* Full-Screen Action Button */}
                <button
                  id="maximize-image-fullscreen"
                  onClick={() => setIsFullscreen(true)}
                  className="absolute top-4 right-4 p-1 rounded bg-[#fdfbf6]/80 text-[#544333] hover:bg-white border border-[#cbd9b5] transition-all z-25 flex items-center gap-1 text-[8px] font-serif font-black px-1.5 cursor-pointer uppercase shadow-xs opacity-65 hover:opacity-100"
                >
                  <Maximize2 size={9} /> Zoom
                </button>
              </div>

              {/* Fast Navigation Buttons floating on either side on desktop */}
              <div className="absolute w-[92%] sm:w-[94%] inset-x-0 mx-auto flex justify-between top-1/2 -translate-y-1/2 pointer-events-none z-20">
                <button
                  id="prev-image-arrow"
                  onClick={handlePrevImage}
                  className="p-1.5 rounded-full bg-[#fdfbf6]/90 hover:bg-[#faedd2] text-[#544333] border border-[#cbd9b5] transition-colors pointer-events-auto cursor-pointer shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  id="next-image-arrow"
                  onClick={handleNextImage}
                  className="p-1.5 rounded-full bg-[#fdfbf6]/90 hover:bg-[#faedd2] text-[#544333] border border-[#cbd9b5] transition-colors pointer-events-auto cursor-pointer shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Filmstrip / Thumbnail Selection Strip */}
            <div className="w-full pb-1.5 z-10 border-t border-[#dfd4c5] pt-2">
              <span className="block text-center font-serif text-[9px] uppercase tracking-wider text-[#8a765d] mb-1.5 font-bold">
                Polaroid Stamp Strip
              </span>
              <div className="flex gap-2 justify-center items-center overflow-x-auto no-scrollbar py-0.5">
                {selectedBox.items.map((item, idx) => {
                  const isSelected = selectedBoxActiveIndex === idx;
                  return (
                    <motion.div
                      key={item.id}
                      id={`thumbnail-strip-idx-${idx}`}
                      onClick={() => setSelectedBoxActiveIndex(idx)}
                      className={`relative w-[46px] h-[36px] rounded-md overflow-hidden border cursor-pointer select-none shrink-0 transition-all ${
                        isSelected
                          ? "border-[#816c52] ring-2 ring-[#ebd299] shadow-md scale-103"
                          : "border-[#dfd4c5] opacity-65 hover:opacity-100"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Image
                        src={item.imageSrc}
                        alt="Scrapbook thumb"
                        fill
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN VIEWPORT OVERLAYS */}
      <AnimatePresence>
        {selectedBox && isFullscreen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            id="fullscreen-lightbox"
            className="absolute inset-0 bg-stone-900/98 z-55 flex flex-col justify-between p-5 rounded-3xl"
          >
            {/* Close fullscreen and return back to gallery modal box view */}
            <div className="flex justify-between items-center w-full z-20">
              <span className="font-serif text-[10px] tracking-wide text-white/70 font-bold uppercase">
                {selectedBox.title} — POLAROID LOUP DETAIL
              </span>
              <button
                id="close-fullscreen-lightbox"
                onClick={() => setIsFullscreen(false)}
                className="px-3.5 py-1.5 bg-[#fdfbf6] hover:bg-[#faedd2] text-[#544333] text-[9px] font-serif font-black tracking-wider uppercase rounded-full border border-[#cbd9b5] cursor-pointer flex items-center gap-1 select-none transition-all"
              >
                <Minimize2 size={11} /> Minimize
              </button>
            </div>

            {/* Center massive imagery */}
            <div className="flex-1 w-full flex items-center justify-center relative my-3 z-10 select-none">
              <Image
                src={selectedBox.items[selectedBoxActiveIndex].imageSrc}
                alt="Fullscreen memory detail"
                width={800}
                height={600}
                className="max-w-full max-h-[290px] md:max-h-[340px] h-auto object-contain rounded-xl shadow-2xl border border-white/10"
              />

              {/* Fast arrows keys left right on fullscreen too */}
              <button
                onClick={handlePrevImage}
                className="absolute left-2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white border border-white/10 z-20 transition-all cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white border border-white/10 z-20 transition-all cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Bottom beautiful overlay caption card */}
            <div className="z-10 bg-[#fdfbf6]/95 backdrop-blur-md rounded-2xl p-4 border border-[#cbd9b5] text-center shadow-lg max-w-sm mx-auto">
              <p className="font-serif text-[11px] leading-relaxed font-bold text-[#544333] italic">
                "{selectedBox.items[selectedBoxActiveIndex].caption}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Relive Journey button floating underneath */}
      <div className="z-30 w-full flex justify-center mt-1 pt-2 border-t border-[#dfd4c5]/40">
        <motion.button
          id="replay-journey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          onClick={onReset}
          className="px-4 py-2.5 bg-[#4a3525] hover:bg-[#2d1e13] text-[#fbf8f2] font-serif font-black text-[9px] tracking-wider uppercase rounded-full shadow-md flex items-center gap-1.5 cursor-pointer pointer-events-auto transition-all border border-[#23170e]"
        >
          <RotateCcw size={9} /> Relive Our Voyage
        </motion.button>
      </div>
    </div>
  );
}

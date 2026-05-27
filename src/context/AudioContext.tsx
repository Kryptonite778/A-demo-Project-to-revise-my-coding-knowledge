import React, { createContext, useContext, useState, useEffect, useRef } from "react";

export type SFXType = "stones" | "clouds" | "constellations" | "stage-transition";

interface AudioContextProps {
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  volume: number; // 0.0 to 1.0 (ambient music volume)
  setVolume: (vol: number) => void;
  playSFX: (type: SFXType) => void;
  startAmbientMusic: () => void;
  hasInteracted: boolean;
  backgroundMusicUrl: string;
  setBackgroundMusicUrl: (url: string) => void;
}

const AudioContext = createContext<AudioContextProps | undefined>(undefined);

// Minimalist soothing piano music as default background music
export const AUDIO_CONFIG = {
  // Classical masterpieces desired by the user - defaulted to beautiful soothing piano
  furElise: "https://on.soundcloud.com/GRxPVOvoZT0BrSVMMY",
  mozartSymphony40: "https://on.soundcloud.com/GRxPVOvoZT0BrSVMMY",

  // Default background music link (swapping this changes default across app)
  backgroundMusic: "https://audio.jukehost.co.uk/019e6918-23fd-707e-aece-63bb717bb5d8"
};

export const MUSIC_ASSETS = {
  ambient: AUDIO_CONFIG.backgroundMusic
};

export const SFX_ASSETS = {
  stones: "/assets/sounds/water-ripple.mp3",
  clouds: "/assets/sounds/magic-chime.mp3",
  constellations: "/assets/sounds/star-twinkle.mp3",
  transition: "/assets/sounds/soft-success-bell.mp3"
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMutedState] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("love_app_muted");
      return saved === "true";
    }
    return false;
  });
  const [volume, setVolumeState] = useState<number>(0.3); // Default ambient volume
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [backgroundMusicUrl, setBackgroundMusicUrl] = useState<string>(AUDIO_CONFIG.backgroundMusic);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientSynthIntervalRef = useRef<any>(null);
  const activeSynthNodesRef = useRef<any[]>([]);

  // Initialize Web Audio API on first user interaction for fallback synthesis
  const initWebAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    } catch (e) {
      console.warn("Web Audio Context could not be initialized:", e);
    }
  };

  const setIsMuted = (muted: boolean) => {
    setIsMutedState(muted);
    if (typeof window !== "undefined") {
      localStorage.setItem("love_app_muted", muted ? "true" : "false");
    }
  };

  const setVolume = (v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
  };

  // Triggered on first interaction or when start is called
  const startAmbientMusic = () => {
    if (hasInteracted) return;
    setHasInteracted(true);
    initWebAudio();
  };

  // Force Mute Sync: Update the muted and play property of the audio tag whenever the isMuted state changes
  useEffect(() => {
    const audio = ambientAudioRef.current;
    if (!audio) return;

    console.log("Force Mute Sync - isMuted changed to:", isMuted);
    if (isMuted) {
      audio.volume = 0;
      audio.muted = true;
      try {
        audio.pause();
      } catch (e) {}
    } else {
      audio.muted = false;
      audio.volume = 1; // 1 for active

      if (hasInteracted) {
        audio.play().catch((err) => {
          console.warn("HTML5 audio playback failed:", err);
        });
      }
    }
  }, [isMuted, hasInteracted]);

  // Listen for background music URL updates and instantly update playback
  useEffect(() => {
    const audio = ambientAudioRef.current;
    if (!audio) return;

    console.log(`Changing track to: ${backgroundMusicUrl}`);

    if (hasInteracted && !isMuted) {
      audio.volume = 1; // 1 for active
      audio.muted = false;
      try {
        audio.pause();
        audio.load();
        audio.play().catch((err) => {
          console.warn("HTML5 audio play for new URL failed:", err);
        });
      } catch (err) {
        console.warn("Audio controls error:", err);
      }
    } else {
      audio.volume = 0;
      audio.muted = true;
      try {
        audio.pause();
      } catch (e) {}
    }
  }, [backgroundMusicUrl, hasInteracted, isMuted]);

  // BEAUTIFUL ROMANTIC FM SYNTH INTERLUDE PAD
  // Plays evolving 7th chords in C major (C Maj7, F Maj7) for a dreamy atmosphere
  const playProceduralAmbientSynth = () => {
    if (ambientSynthIntervalRef.current || isMuted) return;
    initWebAudio();

    let chordIndex = 0;
    // Nostalgic, romantic Ghibli chord progression: F Maj7 -> E min7 -> A min7 -> G7 sus4 (Joe Hisaishi style!)
    const chordsList = [
      [174.61, 220.00, 261.63, 329.63], // F Maj7 (F3, A3, C4, E4)  - Dreamy, hopeful forest vibe
      [164.81, 196.00, 246.94, 293.66], // E min7 (E3, G3, B3, D4)  - Soft melancholic sky vibe
      [220.00, 261.63, 329.63, 392.00], // A min7 (A3, C4, E4, G4)  - Mysterious ancient tree vibe
      [196.00, 246.94, 293.66, 349.23]  // G7 sus4 (G3, B3, D4, F4) - Warm sunset over the hills
    ];

    const triggerNextChord = () => {
      if (!audioCtxRef.current || isMuted) return;
      const ctx = audioCtxRef.current;
      
      // Safety resume
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const freqs = chordsList[chordIndex];
      chordIndex = (chordIndex + 1) % chordsList.length;

      const duration = 7.5; // Evolving notes duration
      const now = ctx.currentTime;

      freqs.forEach((freq, idx) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          
          // Introduce subtle frequency modulation (vibrato/warmth)
          const fm = ctx.createOscillator();
          const fmGain = ctx.createGain();
          fm.frequency.value = 0.15 + idx * 0.04; // low speed warm sway
          fmGain.gain.value = 0.8;
          fm.connect(fmGain);
          fmGain.connect(osc.frequency);

          // Exceptionally smooth soft acoustic volume curve (2.2s attack, 3.5s slow release)
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(volume * 0.05, now + 2.2);
          gain.gain.setValueAtTime(volume * 0.05, now + duration - 3.5);
          gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          fm.start(now);
          osc.start(now);

          activeSynthNodesRef.current.push(osc);
          activeSynthNodesRef.current.push(fm);

          osc.stop(now + duration);
          fm.stop(now + duration);
        } catch (e) {
          console.error("Synthesizer voice failed to boot", e);
        }
      });

      // Clear old finished nodes periodically
      setTimeout(() => {
        activeSynthNodesRef.current = activeSynthNodesRef.current.filter(n => n.context.currentTime < n.stopTime);
      }, duration * 1000);
    };

    // Trigger immediately & loop every 7 seconds for overlapping rich harmony
    triggerNextChord();
    ambientSynthIntervalRef.current = setInterval(triggerNextChord, 6800);
  };

  // HIGH FIDELITY unique custom sound effects (SFX) per user interaction
  const playSFX = (type: SFXType) => {
    initWebAudio();
    if (isMuted) return;

    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }

    let assetPath = "";
    let synthFallback = () => {};

    switch (type) {
      case "stones":
        assetPath = SFX_ASSETS.stones;
        synthFallback = synthWaterRipple;
        break;
      case "clouds":
        assetPath = SFX_ASSETS.clouds;
        synthFallback = synthMagicChime;
        break;
      case "constellations":
        assetPath = SFX_ASSETS.constellations;
        synthFallback = synthStarTwinkle;
        break;
      case "stage-transition":
        assetPath = SFX_ASSETS.transition;
        synthFallback = synthStageTransitionBell;
        break;
    }

    try {
      const audio = new Audio(assetPath);
      audio.volume = 0.6;
      audio.onerror = () => {
        synthFallback();
      };
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          synthFallback();
        });
      }
    } catch (e) {
      synthFallback();
    }
  };

  /* ----------------- SPECIFIC HIGH-FIDELITY SYNTH FALLBACKS ----------------- */

  const synthWaterRipple = () => {
    if (!audioCtxRef.current || isMuted) return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.22);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.24);

      // Liquid reflection harmonic
      const reflectionOsc = ctx.createOscillator();
      const reflectionGain = ctx.createGain();

      reflectionOsc.type = "sine";
      reflectionOsc.frequency.setValueAtTime(1360, now + 0.05);
      reflectionOsc.frequency.exponentialRampToValueAtTime(240, now + 0.18);

      reflectionGain.gain.setValueAtTime(0.12, now + 0.05);
      reflectionGain.gain.exponentialRampToValueAtTime(0.005, now + 0.18);

      reflectionOsc.connect(reflectionGain);
      reflectionGain.connect(ctx.destination);

      reflectionOsc.start(now + 0.05);
      reflectionOsc.stop(now + 0.2);
    } catch (e) {}
  };

  const synthMagicChime = () => {
    if (!audioCtxRef.current || isMuted) return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();
      
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(210, now);
      osc1.frequency.exponentialRampToValueAtTime(170, now + 0.08);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(420, now);
      osc2.frequency.exponentialRampToValueAtTime(340, now + 0.06);

      gain1.gain.setValueAtTime(0.32, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      gain2.gain.setValueAtTime(0.12, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc1.start(now);
      osc1.stop(now + 0.1);
      osc2.start(now);
      osc2.stop(now + 0.08);
    } catch (e) {}
  };

  const synthStarTwinkle = () => {
    if (!audioCtxRef.current || isMuted) return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1800, now);

      gain.gain.setValueAtTime(0.0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.4);

      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = "sine";
      chime.frequency.setValueAtTime(2700, now + 0.04);
      chimeGain.gain.setValueAtTime(0.0, now + 0.04);
      chimeGain.gain.linearRampToValueAtTime(0.08, now + 0.08);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);

      chime.start(now + 0.04);
      chime.stop(now + 0.3);
    } catch (e) {}
  };

  const synthStageTransitionBell = () => {
    if (!audioCtxRef.current || isMuted) return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;

      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + index * 0.06);

        gain.gain.setValueAtTime(0.18, now + index * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + index * 0.06);
        osc.stop(now + index * 0.06 + 0.5);
      });
    } catch (e) {}
  };

  // Auto clean-up ref effects on unmount
  useEffect(() => {
    return () => {
      if (ambientAudioRef.current) {
        ambientAudioRef.current.pause();
        ambientAudioRef.current = null;
      }
      if (ambientSynthIntervalRef.current) {
        clearInterval(ambientSynthIntervalRef.current);
      }
      activeSynthNodesRef.current.forEach(node => {
        try { node.stop(); } catch (e) {}
      });
    };
  }, []);

  console.log("Current URL being passed to audio tag:", backgroundMusicUrl);

  return (
    <AudioContext.Provider
      value={{
        isMuted,
        setIsMuted,
        volume,
        setVolume,
        playSFX,
        startAmbientMusic,
        hasInteracted,
        backgroundMusicUrl,
        setBackgroundMusicUrl
      }}
    >
      {children}
      <audio
        key={backgroundMusicUrl}
        ref={ambientAudioRef}
        loop
        playsInline
        style={{ display: "none" }}
      >
        <source src={backgroundMusicUrl} type="audio/mpeg" />
      </audio>
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used inside an AudioProvider");
  }
  return context;
}

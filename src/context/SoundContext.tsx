import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';

interface SoundContextType {
  enabled: boolean;
  toggle: () => void;
  playAmbient: () => void;
  playClick: () => void;
  playWhoosh: () => void;
  playReveal: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

// Generate short audio tones programmatically
function createOscillator(ctx: AudioContext, freq: number, duration: number, volume: number, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

function createNoise(ctx: AudioContext, duration: number, volume: number) {
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.5;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + duration);
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playClick = useCallback(() => {
    if (!enabled) return;
    const ctx = getCtx();
    createOscillator(ctx, 800, 0.08, 0.06, 'sine');
  }, [enabled, getCtx]);

  const playWhoosh = useCallback(() => {
    if (!enabled) return;
    const ctx = getCtx();
    createNoise(ctx, 0.25, 0.04);
  }, [enabled, getCtx]);

  const playReveal = useCallback(() => {
    if (!enabled) return;
    const ctx = getCtx();
    createOscillator(ctx, 523, 0.3, 0.05, 'sine'); // C5
    setTimeout(() => createOscillator(ctx, 659, 0.4, 0.05, 'sine'), 100); // E5
    setTimeout(() => createOscillator(ctx, 784, 0.6, 0.06, 'sine'), 200); // G5
  }, [enabled, getCtx]);

  const playAmbient = useCallback(() => {
    if (!enabled) return;
    const ctx = getCtx();
    // Subtle low hum
    createOscillator(ctx, 80, 2.0, 0.008, 'sine');
    createOscillator(ctx, 120, 2.0, 0.006, 'sine');
  }, [enabled, getCtx]);

  const toggle = useCallback(() => {
    setEnabled(prev => {
      if (!prev) {
        getCtx();
      }
      return !prev;
    });
  }, [getCtx]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  return (
    <SoundContext.Provider value={{ enabled, toggle, playClick, playWhoosh, playReveal, playAmbient }}>
      {children}
    </SoundContext.Provider>
  );
}



export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}

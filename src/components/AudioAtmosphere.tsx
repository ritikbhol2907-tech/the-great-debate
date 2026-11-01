import { useState, useEffect, useRef, useCallback } from 'react';
import './AudioAtmosphere.css';

interface AudioAtmosphereProps {
  isMuted: boolean;
  onToggle: (muted: boolean) => void;
}

export function AudioAtmosphere({ isMuted, onToggle }: AudioAtmosphereProps) {
  const [active, setActive] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<{ source: AudioBufferSourceNode; gain: GainNode }[]>([]);
  const [volume, setVolume] = useState(0.15);

  // Generate ambient drone using Web Audio API
  const generateAmbientSound = useCallback(() => {
    if (audioContextRef.current) return;

    const ctx = new AudioContext();
    audioContextRef.current = ctx;
    const masterGain = ctx.createGain();
    masterGain.gain.value = volume;
    gainNodeRef.current = masterGain;
    masterGain.connect(ctx.destination);

    // Layer 1: Warm low drone
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 80;
    const g1 = ctx.createGain();
    g1.gain.value = 0.3;
    osc1.connect(g1).connect(masterGain);
    osc1.start();

    // Layer 2: Subtle harmonic
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 120;
    const g2 = ctx.createGain();
    g2.gain.value = 0.15;
    osc2.connect(g2).connect(masterGain);
    osc2.start();

    // Layer 3: Very subtle high shimmer
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.value = 400;
    const g3 = ctx.createGain();
    g3.gain.value = 0.03;
    osc3.connect(g3).connect(masterGain);
    osc3.start();

    // Layer 4: Slow LFO for movement
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 5;
    lfo.connect(lfoGain).connect(osc1.frequency);
    lfo.start();

    nodesRef.current = [
      { source: osc1, gain: g1 },
      { source: osc2, gain: g2 },
      { source: osc3, gain: g3 },
    ];

    setActive(true);
  }, [volume]);

  const stopAmbientSound = useCallback(() => {
    nodesRef.current.forEach(({ source }) => {
      try { source.stop(); } catch {}
    });
    nodesRef.current = [];
    try { audioContextRef.current?.close(); } catch {}
    audioContextRef.current = null;
    gainNodeRef.current = null;
    setActive(false);
  }, []);

  const toggle = useCallback(() => {
    if (active) {
      stopAmbientSound();
      onToggle(true);
    } else {
      generateAmbientSound();
      onToggle(false);
    }
  }, [active, generateAmbientSound, stopAmbientSound, onToggle]);

  // Update volume
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume;
    }
  }, [volume, active]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch {}
      }
    };
  }, []);

  return (
    <div className={`audio-atmosphere ${active ? 'audio-atmosphere--active' : ''}`}>
      <button
        className="audio-atmosphere__toggle"
        onClick={toggle}
        aria-label={active ? 'Mute atmosphere' : 'Play atmosphere'}
        title={active ? 'Mute atmosphere' : 'Play ambient debate hall atmosphere'}
      >
        <svg className="audio-atmosphere__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {active ? (
            <>
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          ) : (
            <>
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </>
          )}
        </svg>
        <div className="audio-atmosphere__sound-waves">
          {[0, 1, 2].map(i => (
            <span key={i} className={`audio-atmosphere__wave audio-atmosphere__wave--${i + 1}`}></span>
          ))}
        </div>
      </button>

      <div className="audio-atmosphere__volume">
        <input
          type="range"
          min="0"
          max="100"
          value={volume * 100}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          aria-label="Volume"
        />
      </div>
    </div>
  );
}

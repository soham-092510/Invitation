import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AmbientMusicPlayerProps {
  enabled: boolean;
  audioSrc: string;
  trackTitle: string;
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Supports either an authorized MP3 track (`audioSrc`) with smooth fade-in,
 * or an original dreamy, atmospheric late-night synth-piano instrumental
 * inspired by the relaxed mood of Heat Waves when `audioSrc` is empty.
 */
export const AmbientMusicPlayer: React.FC<AmbientMusicPlayerProps> = ({
  enabled,
  audioSrc,
  trackTitle,
  isPlaying,
  onToggle,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!enabled) return;

    if (audioSrc.trim()) {
      if (!audioRef.current) {
        const audio = new Audio(audioSrc);
        audio.loop = true;
        audio.volume = 0;
        audioRef.current = audio;
      }

      const audio = audioRef.current;
      let fadeTimer: number | null = null;

      if (isPlaying) {
        audio
          .play()
          .then(() => {
            let vol = audio.volume;
            fadeTimer = window.setInterval(() => {
              vol = Math.min(0.45, vol + 0.04);
              audio.volume = vol;
              if (vol >= 0.45 && fadeTimer !== null) {
                window.clearInterval(fadeTimer);
              }
            }, 130);
          })
          .catch(() => {
            // Browser autoplay restriction ignored gracefully
          });
      } else {
        audio.pause();
      }

      return () => {
        if (fadeTimer !== null) window.clearInterval(fadeTimer);
      };
    }

    const stopSynth = () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
        masterGainRef.current = null;
      }
    };

    if (!isPlaying) {
      stopSynth();
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    // Master low-pass & warm fade-in
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.8);

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(1450, ctx.currentTime);

    masterGain.connect(warmthFilter);
    warmthFilter.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Dreamy, nostalgic 4-bar progression (F#m7 -> Dmaj7 -> A -> Eadd9)
    const chords: Array<{ bass: number; pad: number[]; bell: number }> = [
      { bass: 92.5, pad: [185.0, 220.0, 277.18, 329.63], bell: 554.37 },
      { bass: 73.42, pad: [146.83, 220.0, 277.18, 369.99], bell: 659.25 },
      { bass: 110.0, pad: [220.0, 277.18, 329.63, 440.0], bell: 554.37 },
      { bass: 82.41, pad: [164.81, 246.94, 329.63, 415.3], bell: 493.88 },
    ];

    let bar = 0;

    const triggerBar = () => {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const chord = chords[bar % chords.length];
      bar += 1;

      // Soft warm sub-bass
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(chord.bass, now);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.09, now + 0.35);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
      bassOsc.connect(bassGain);
      bassGain.connect(masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 3.45);

      // Dreamy electric-piano pad voices
      chord.pad.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.032, now + 0.45 + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now + idx * 0.06);
        osc.stop(now + 3.55);
      });

      // Shimmering bell accent mid-bar
      const bellOsc = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bellOsc.type = 'sine';
      bellOsc.frequency.setValueAtTime(chord.bell, now + 1.4);
      bellGain.gain.setValueAtTime(0.0001, now + 1.4);
      bellGain.gain.exponentialRampToValueAtTime(0.025, now + 1.48);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.3);
      bellOsc.connect(bellGain);
      bellGain.connect(masterGain);
      bellOsc.start(now + 1.4);
      bellOsc.stop(now + 3.35);
    };

    triggerBar();
    timerRef.current = window.setInterval(triggerBar, 3200);

    return stopSynth;
  }, [enabled, audioSrc, isPlaying]);

  if (!enabled) return null;

  return (
    <button
      type="button"
      className="audio-fab"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={trackTitle}
    >
      {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>{isPlaying ? 'Music On' : 'Music Off'}</span>
    </button>
  );
};

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { MusicSettingsRow } from '@/types/database';
import { getPublicStorageUrl } from '@/lib/storage/media';

const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [146.83, 174.61, 220.0, 261.63],
  [233.08, 293.66, 349.23, 440.0],
  [196.0, 261.63, 329.63, 392.0],
];

export function MusicPlayer({ settings }: { settings: MusicSettingsRow | null }) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const chordIdxRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const uploadedUrl =
    settings?.music_mode === 'uploaded'
      ? getPublicStorageUrl('background-music', settings.audio_path)
      : null;

  const stopAmbient = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const stopAll = useCallback(() => {
    stopAmbient();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setPlaying(false);
  }, [stopAmbient]);

  useEffect(() => {
    stopAmbient();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current.load();
      audioRef.current = null;
    }
    const frameId = window.requestAnimationFrame(() => {
      setPlaying(false);
      setError(null);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [settings?.music_mode, uploadedUrl, stopAmbient]);

  useEffect(() => {
    return () => {
      stopAmbient();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      ctxRef.current?.close().catch(() => {});
    };
  }, [stopAmbient]);

  if (settings && !settings.enabled) return null;

  const playChord = () => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = CHORDS[chordIdxRef.current % CHORDS.length];
    chordIdxRef.current += 1;

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.8 + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + 4.4);
    });
  };

  const toggle = async () => {
    setError(null);

    if (playing) {
      stopAll();
      return;
    }

    if (settings?.music_mode === 'uploaded') {
      if (!uploadedUrl) {
        setError('No uploaded song configured.');
        return;
      }

      if (!audioRef.current) {
        const el = new Audio();
        el.preload = 'metadata';
        el.loop = true;
        el.addEventListener('ended', () => setPlaying(false));
        el.addEventListener('error', () => {
          setError('Could not load song from Supabase.');
          setPlaying(false);
        });
        audioRef.current = el;
      }

      if (audioRef.current.src !== uploadedUrl) {
        audioRef.current.src = uploadedUrl;
        audioRef.current.load();
      }

      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setError('Playback blocked or file unavailable.');
        setPlaying(false);
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    if (ctxRef.current.state === 'suspended') await ctxRef.current.resume();

    setPlaying(true);
    playChord();
    intervalRef.current = window.setInterval(playChord, 3800);
  };

  return (
    <div className="flex flex-col items-end">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Toggle background music"
        className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-paper border border-borderwarm shadow-sm hover:border-blush transition-all text-xs sm:text-sm font-medium text-charcoal"
      >
        <div className={`flex items-end gap-[2px] h-4 w-4 justify-center ${playing ? 'playing' : ''}`}>
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
        </div>
        <span className="hidden sm:inline">{playing ? 'Pause Our Song' : 'Play Our Song'}</span>
        <span className="sm:hidden">{playing ? 'Pause' : 'Song'}</span>
      </button>
      {error && (
        <span role="status" className="text-[11px] text-terracotta mt-1">
          {error}
        </span>
      )}
    </div>
  );
}
'use client';

import { useEffect, useRef, useState } from 'react';

interface VoiceNotePlayerProps {
  src: string | null;
}

export function VoiceNotePlayer({ src }: VoiceNotePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const audioEl = audioRef.current;
  return () => {
    audioEl?.pause();
  };
}, []);

  if (!src) return null;

  const toggle = async () => {
    const el = audioRef.current;
    if (!el) return;
    try {
      setError(null);
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        await el.play();
        setPlaying(true);
      }
    } catch {
      setError('Unable to play voice note.');
      setPlaying(false);
    }
  };

  const fmt = (sec: number) => {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="mt-6 p-3.5 rounded-xl bg-paper border border-borderwarm space-y-2">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setError('Audio file could not be loaded.');
          setPlaying(false);
        }}
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className="w-10 h-10 rounded-full bg-terracotta text-paper flex items-center justify-center shrink-0 hover:bg-[#733B31]"
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={(e) => {
            const next = Number(e.target.value);
            if (audioRef.current) audioRef.current.currentTime = next;
            setCurrentTime(next);
          }}
          className="flex-1 accent-[#8B4A3E]"
          aria-label="Voice note progress"
        />
        <span className="text-xs text-muted tabular-nums">
          {fmt(currentTime)} / {fmt(duration)}
        </span>
      </div>
      {error && <p className="text-xs text-terracotta">{error}</p>}
    </div>
  );
}
"use client";

import { useRef, useState } from "react";
import { Music, Pause } from "lucide-react";

export function MusicPlayer({ url }: { url: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setPlaying(!playing);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio ref={audioRef} src={url} loop />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Musiqini dayandır" : "Musiqini çal"}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream shadow-lg transition hover:scale-105"
      >
        {playing ? <Pause size={18} /> : <Music size={18} />}
      </button>
    </div>
  );
}

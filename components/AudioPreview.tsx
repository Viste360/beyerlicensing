"use client";

import { useEffect, useRef } from "react";

/**
 * Plays the first N seconds then stops automatically.
 * No manual preview editing needed.
 */
export default function AudioPreview({ src, seconds = 30 }: { src: string; seconds?: number }) {
  const ref = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onTime = () => {
      if (el.currentTime >= seconds) {
        el.pause();
      }
    };

    el.addEventListener("timeupdate", onTime);
    return () => el.removeEventListener("timeupdate", onTime);
  }, [seconds]);

  if (!src) {
    return <div className="text-sm text-black/60">Preview not connected yet.</div>;
  }

  return <audio ref={ref} controls className="w-full" preload="none" src={src} />;
}

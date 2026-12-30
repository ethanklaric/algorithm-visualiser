import { useEffect, useState } from "react";
import { PLAYBACK_SPEED } from "../config/limits";

export function usePlayback(trace: object, length: number) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(PLAYBACK_SPEED.default);

  const [previousTrace, setPreviousTrace] = useState(trace);
  if (trace !== previousTrace) {
    setPreviousTrace(trace);
    setPosition(0);
    setPlaying(false);
  }

  const isPlaying = playing && position < length;

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let owed = 0; // steps not taken yet

    const tick = (now: number) => {
      owed += ((now - last) / 1000) * speed;
      last = now;
      const whole = Math.floor(owed);
      if (whole > 0) {
        owed -= whole;
        setPosition((current) => Math.min(length, current + whole));
      }
      frame = requestAnimationFrame(tick);
    };
    let frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [isPlaying, speed, length]);

  const seek = (next: number) => {
    setPlaying(false);
    setPosition(Math.min(length, Math.max(0, next)));
  };

  const toggle = () => {
    if (position >= length) setPosition(0);
    setPlaying(!isPlaying);
  };

  return { position, length, isPlaying, speed, setSpeed, seek, toggle };
}

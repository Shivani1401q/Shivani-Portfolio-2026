"use client";

import { useEffect, useMemo, useState } from "react";

export function useRotatingText(items: string[], delay = 1800) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, delay);
    return () => window.clearInterval(timer);
  }, [delay, items.length]);

  return items[index];
}

export function useKonamiCode(onComplete: () => void) {
  const code = useMemo(
    () => ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"],
    []
  );

  useEffect(() => {
    let position = 0;
    const handler = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === code[position]) {
        position += 1;
        if (position === code.length) {
          onComplete();
          position = 0;
        }
      } else {
        position = 0;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [code, onComplete]);
}

"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    document.documentElement.classList.toggle("dark", !isLight);
  }, [isLight]);

  return (
    <button
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="glass fixed right-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-full text-slate-100 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-aqua light:text-ink"
      onClick={() => setIsLight((value) => !value)}
      type="button"
    >
      {isLight ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb, Trophy } from "lucide-react";
import { useCallback, useState } from "react";
import { useKonamiCode } from "@/hooks";

const facts = [
  "Attention helps transformers decide which words matter most in context.",
  "Embeddings turn content into numbers that preserve meaning.",
  "Good dashboards answer a decision, not just a curiosity."
];

export function EasterEggs() {
  const [fact, setFact] = useState<string | null>(null);
  const [achievement, setAchievement] = useState(false);

  useKonamiCode(
    useCallback(() => {
      setAchievement(true);
      window.setTimeout(() => setAchievement(false), 3800);
    }, [])
  );

  return (
    <>
      <button
        aria-label="Reveal an AI fact"
        className="glass fixed bottom-4 left-4 z-50 grid h-11 w-11 place-items-center rounded-full text-lime transition hover:scale-105"
        onClick={() => setFact(facts[Math.floor(Math.random() * facts.length)])}
        type="button"
      >
        <Lightbulb size={18} />
      </button>
      <AnimatePresence>
        {fact ? (
          <motion.div
            className="glass fixed bottom-20 left-4 z-50 max-w-xs rounded-2xl p-4 text-sm text-white light:text-ink"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            onClick={() => setFact(null)}
          >
            {fact}
          </motion.div>
        ) : null}
        {achievement ? (
          <motion.div
            className="glass fixed right-4 top-20 z-50 flex max-w-sm items-center gap-3 rounded-2xl p-4 text-white light:text-ink"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
          >
            <Trophy className="text-lime" />
            Project achievement unlocked: recruiter curiosity boosted.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

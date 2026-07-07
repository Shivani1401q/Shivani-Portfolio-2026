"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Section } from "@/components/Section";
import { timeline } from "@/lib/content";

export function AboutTimeline() {
  const [active, setActive] = useState(5);

  return (
    <Section id="journey" eyebrow="About Me" title="A learning journey shaped by projects, curiosity, and practical problem solving.">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass h-fit rounded-3xl p-6">
          <p className="text-lg leading-8 text-slate-200 light:text-slate-700">
            I enjoy solving problems with technology, data, and AI. My path is built on curiosity: learn a concept, build something small, explain what changed, and improve the next version.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-300 light:text-slate-700">
            This site turns that mindset into an experience for recruiters: proof that I can learn, document, communicate, and keep growing.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-white/15 light:bg-ink/10" aria-hidden="true" />
          <div className="space-y-4">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isActive = active === index;
              return (
                <motion.button
                  className="group relative w-full text-left"
                  key={item.title}
                  onClick={() => setActive(index)}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.04 }}
                  type="button"
                >
                  <div className="glass ml-12 rounded-2xl p-5 transition group-hover:-translate-y-1 group-hover:border-aqua/40">
                    <span className="absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full border border-aqua/40 bg-ink text-aqua light:bg-white">
                      <Icon size={18} />
                    </span>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-xl font-semibold text-white light:text-ink">{item.title}</h3>
                      <span className="text-sm text-coral">{item.period}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 leading-7 text-slate-300 light:text-slate-700">{item.detail}</p>
                          <p className="mt-3 rounded-2xl bg-white/8 p-4 text-sm text-lime light:bg-ink/5 light:text-emerald-700">
                            Outcome: {item.outcome}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

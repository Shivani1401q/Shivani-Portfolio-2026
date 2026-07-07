"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import { profile } from "@/lib/content";
import { useRotatingText } from "@/hooks";

export function Hero() {
  const role = useRotatingText(profile.roles);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-24 pt-24 sm:px-8">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {Array.from({ length: 42 }).map((_, index) => (
          <motion.span
            className="absolute h-1.5 w-1.5 rounded-full bg-aqua/60"
            initial={{ opacity: 0.15, scale: 0.8 }}
            animate={{ opacity: [0.15, 0.8, 0.15], y: [-10, 16, -10] }}
            transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.08 }}
            key={index}
            style={{ left: `${(index * 29) % 100}%`, top: `${(index * 47) % 100}%` }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-slate-200 light:border-ink/10 light:text-slate-700">
            <Sparkles size={16} className="text-lime" />
            Beyond my resume
          </div>
          <h1 className="font-display text-5xl font-semibold leading-tight text-white light:text-ink sm:text-7xl lg:text-8xl">
            {profile.siteName}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl font-medium text-slate-200 light:text-slate-700 sm:text-3xl">
            {profile.tagline.join(" ")}
          </p>
          <div className="mt-7 min-h-12 text-2xl font-semibold text-aqua sm:text-4xl" aria-live="polite">
            <span className="text-white/70 light:text-ink/70">I am a </span>
            <motion.span key={role} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="premium-text">
              {role}
            </motion.span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 light:text-slate-700">
            A growing technologist using data, Python, dashboards, and AI tools to solve problems, explain ideas, and build useful projects.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="inline-flex items-center justify-center gap-2 rounded-full bg-aqua px-6 py-3 font-semibold text-ink transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-aqua" href="#journey">
              Explore My Journey <ArrowDown size={18} />
            </a>
            <a className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-aqua light:text-ink" href={profile.resume}>
              Download Resume <Download size={18} />
            </a>
            <a className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-coral hover:text-coral focus:outline-none focus:ring-2 focus:ring-coral light:border-ink/15 light:text-ink" href="#contact">
              Contact Me <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[470px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_120deg,#66e3ff,#c7f464,#ff7a90,#a78bfa,#66e3ff)] blur-2xl opacity-30" />
          <div className="glass relative h-full overflow-hidden rounded-[2rem] p-5">
            <Image
              src="/assets/profile-placeholder.svg"
              alt="Professional profile placeholder for Shivani"
              width={720}
              height={720}
              priority
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className="glass absolute -bottom-4 left-5 right-5 rounded-2xl p-4">
            <p className="text-sm text-slate-300 light:text-slate-700">Current focus</p>
            <p className="font-semibold text-white light:text-ink">Data analytics, Python, ML fundamentals, and LLM workflows</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { Section } from "@/components/Section";
import { achievements, articles, hireReasons, profile, techStack } from "@/lib/content";

export function PhilosophyJournalAchievements() {
  return (
    <>
      <Section id="philosophy" eyebrow="Learning Philosophy" title="I believe learning by building is the fastest way to grow.">
        <div className="grid gap-5 md:grid-cols-3">
          {["Learn the idea", "Build the proof", "Explain the lesson"].map((item, index) => (
            <motion.div className="glass rounded-3xl p-6" key={item} whileHover={{ y: -6 }}>
              <p className="text-sm text-aqua">0{index + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white light:text-ink">{item}</h3>
              <p className="mt-3 leading-7 text-slate-300 light:text-slate-700">
                {index === 0 ? "Break a topic into simple parts." : index === 1 ? "Turn the idea into a project or experiment." : "Document what worked, what failed, and what changed."}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="journal" eyebrow="Learning Journal" title="Articles that show how I think, not just what I finished.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article className="glass rounded-3xl p-5 transition hover:-translate-y-1 hover:border-coral/50" key={article}>
              <p className="text-sm text-lime">Draft article</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white light:text-ink">{article}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300 light:text-slate-700">Replace this preview with a short reflection, project note, or interview learning.</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="achievements" eyebrow="Achievements" title="Progress metrics that make the learning visible.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div className="glass rounded-3xl p-5 text-center" key={achievement.label}>
                <Icon className="mx-auto text-aqua" size={26} />
                <p className="mt-4 font-display text-3xl font-semibold text-white light:text-ink">{achievement.value}</p>
                <p className="mt-2 text-sm text-slate-300 light:text-slate-700">{achievement.label}</p>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}

export function TechStackAndRecruiter() {
  return (
    <>
      <Section id="stack" eyebrow="Tech Stack Wall" title="Tools I am using, learning, and connecting through projects.">
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech, index) => (
            <motion.span
              className="glass rounded-full px-5 py-3 font-semibold text-white light:text-ink"
              key={tech}
              animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
              transition={{ duration: 5 + (index % 4), repeat: Infinity }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </Section>

      <Section id="hire" eyebrow="Recruiter Dashboard" title="Why hire me? Because I can grow into the work and communicate the journey.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hireReasons.map((reason) => (
            <div className="glass rounded-3xl p-5 transition hover:-translate-y-1 hover:border-lime/50" key={reason}>
              <p className="font-display text-xl font-semibold text-white light:text-ink">{reason}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300 light:text-slate-700">
                Demonstrated through project-based learning, written reflection, and consistent improvement.
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s talk about data, AI, support, engineering, or a role where learning matters.">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <form className="glass rounded-3xl p-6" action="/api/contact" method="post">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-300 light:text-slate-700">
              Name
              <input className="mt-2 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none focus:border-aqua light:bg-white light:text-ink" name="name" required />
            </label>
            <label className="text-sm text-slate-300 light:text-slate-700">
              Email
              <input className="mt-2 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none focus:border-aqua light:bg-white light:text-ink" name="email" required type="email" />
            </label>
          </div>
          <label className="mt-4 block text-sm text-slate-300 light:text-slate-700">
            Message
            <textarea className="mt-2 min-h-36 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-white outline-none focus:border-aqua light:bg-white light:text-ink" name="message" required />
          </label>
          <button className="mt-5 inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 font-semibold text-ink transition hover:scale-[1.02]" type="submit">
            Send Message <Send size={17} />
          </button>
        </form>
        <div className="space-y-4">
          <div className="glass rounded-3xl p-6">
            <p className="flex items-center gap-3 text-slate-200 light:text-slate-700"><Mail size={18} /> {profile.email}</p>
            <p className="mt-4 flex items-center gap-3 text-slate-200 light:text-slate-700"><MapPin size={18} /> {profile.location}</p>
            <div className="mt-5 flex gap-3">
              <a className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white light:border-ink/15 light:text-ink" href={profile.linkedin}>LinkedIn</a>
              <a className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white light:border-ink/15 light:text-ink" href={profile.github}>GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

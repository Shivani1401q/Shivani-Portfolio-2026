"use client";

import { Cell, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { Section } from "@/components/Section";
import { skills } from "@/lib/content";

export function SkillsDashboard() {
  const groups = Array.from(new Set(skills.map((skill) => skill.group)));

  return (
    <Section id="skills" eyebrow="Skills Dashboard" title="A practical map of tools, confidence, and where each skill has been used.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass rounded-3xl p-6">
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skills.slice(0, 10)}>
                <PolarGrid stroke="rgba(255,255,255,.14)" />
                <PolarAngleAxis dataKey="name" tick={{ fill: "currentColor", fontSize: 11 }} />
                <Radar dataKey="confidence" stroke="#66e3ff" fill="#66e3ff" fillOpacity={0.28} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-5">
          {groups.map((group) => (
            <div className="glass rounded-3xl p-5" key={group}>
              <h3 className="font-display text-xl font-semibold text-white light:text-ink">{group}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {skills
                  .filter((skill) => skill.group === group)
                  .map((skill) => (
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 transition hover:-translate-y-1 hover:border-aqua/50 light:bg-white/70" key={skill.name}>
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-white light:text-ink">{skill.name}</p>
                        <span className="text-sm text-aqua">{skill.confidence}%</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300 light:text-slate-700">{skill.experience}</p>
                      <p className="mt-1 text-xs text-coral">Used in: {skill.project}</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-aqua via-lime to-coral" style={{ width: `${skill.confidence}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

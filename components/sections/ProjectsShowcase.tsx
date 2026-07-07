"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/Section";
import { projects } from "@/lib/content";

export function ProjectsShowcase() {
  return (
    <Section id="projects" eyebrow="Project Showcase" title="Two practical projects with business thinking, technical workflow, and honest learning.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            className="glass group overflow-hidden rounded-3xl p-6"
            key={project.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.12 }}
          >
            <div className="mb-8 h-52 rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(102,227,255,.18),rgba(255,122,144,.12),rgba(199,244,100,.12))] p-5">
              <div className="grid h-full grid-cols-3 gap-3">
                {project.workflow.slice(0, 6).map((step, stepIndex) => (
                  <div className="grid place-items-center rounded-xl bg-white/8 p-3 text-center text-xs font-semibold text-slate-100 light:bg-white/70 light:text-ink" key={step}>
                    {stepIndex + 1}. {step}
                  </div>
                ))}
              </div>
            </div>
            <h3 className="font-display text-3xl font-semibold text-white light:text-ink">{project.title}</h3>
            <p className="mt-4 leading-7 text-slate-300 light:text-slate-700">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300 light:border-ink/10 light:text-slate-700" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-ink transition hover:scale-[1.02]" href={`/projects/${project.slug}`}>
                View Case Study <ArrowUpRight size={17} />
              </Link>
              <a className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:border-aqua hover:text-aqua light:border-ink/15 light:text-ink" href={project.github}>
                GitHub <Github size={17} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

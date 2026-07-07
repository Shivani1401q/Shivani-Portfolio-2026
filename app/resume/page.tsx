import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile, projects, skills, certificates, experience } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description: "Professional resume page for Shivani."
};

export default function ResumePage() {
  return (
    <>
      <Nav />
      <ThemeToggle />
      <main id="main" className="mx-auto max-w-5xl px-5 pb-20 pt-28 sm:px-8">
        <section className="glass rounded-3xl p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-aqua">Professional Resume</p>
              <h1 className="mt-3 font-display text-5xl font-semibold text-white light:text-ink">{profile.name}</h1>
              <p className="mt-4 max-w-2xl leading-8 text-slate-300 light:text-slate-700">
                Aspiring data analyst, Python developer, and AI learner with project-based experience in analytics, dashboards, and machine learning fundamentals.
              </p>
            </div>
            <a className="inline-flex items-center justify-center gap-2 rounded-full bg-aqua px-5 py-3 font-semibold text-ink" href={profile.resume}>
              Download <Download size={17} />
            </a>
          </div>
        </section>

        <ResumeBlock title="Education">
          <p>Graduation: replace with degree, college, year, and notable coursework.</p>
        </ResumeBlock>

        <ResumeBlock title="Technical Skills">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span className="rounded-full border border-white/10 px-3 py-1 text-sm" key={skill.name}>
                {skill.name}
              </span>
            ))}
          </div>
        </ResumeBlock>

        <ResumeBlock title="Projects">
          <div className="space-y-5">
            {projects.map((project) => (
              <div key={project.slug}>
                <h3 className="font-display text-2xl font-semibold text-white light:text-ink">{project.title}</h3>
                <p className="mt-2 leading-7">{project.summary}</p>
                <p className="mt-2 text-sm text-aqua">{project.tools.join(" | ")}</p>
              </div>
            ))}
          </div>
        </ResumeBlock>

        <ResumeBlock title="Certifications">
          <div className="space-y-3">
            {certificates.map((c, i) => (
              <div key={i}>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm">{c.issuer} • {c.date} {c.link ? (<a className="text-aqua ml-2" href={c.link}>link</a>) : null}</p>
              </div>
            ))}
            {certificates.length === 0 && <p>Add your certificates to `lib/content.ts` → `certificates`.</p>}
          </div>
        </ResumeBlock>

        <ResumeBlock title="Experience">
          <div className="space-y-5">
            {experience.map((e, i) => (
              <div key={i}>
                <h3 className="font-display text-2xl font-semibold text-white light:text-ink">{e.role} — {e.company}</h3>
                <p className="mt-1 text-sm text-aqua">{e.period}</p>
                <p className="mt-2">{e.detail}</p>
                <ul className="mt-2 list-disc pl-5 text-sm">
                  {e.highlights?.map((h: string, idx: number) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
            {experience.length === 0 && <p>Add experience entries in `lib/content.ts` → `experience`.</p>}
          </div>
        </ResumeBlock>

        <ResumeBlock title="Achievements">
          <p>Projects completed, videos created, technologies learned, hours invested, and role preparation milestones.</p>
        </ResumeBlock>
      </main>
    </>
  );
}

function ResumeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass mt-6 rounded-3xl p-7 text-slate-300 light:text-slate-700">
      <h2 className="mb-4 font-display text-3xl font-semibold text-white light:text-ink">{title}</h2>
      {children}
    </section>
  );
}

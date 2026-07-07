import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { AnimatedCursor } from "@/components/AnimatedCursor";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await params;
  const project = projects.find((item) => item.slug === p.slug);
  return {
    title: project?.title ?? "Project",
    description: project?.summary
  };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await params;
  const project = projects.find((item) => item.slug === p.slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <ThemeToggle />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-aqua" href="/">
          <ArrowLeft size={17} /> Back to dashboard
        </Link>
        <section className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-coral">Case Study</p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-white light:text-ink">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 light:text-slate-700">{project.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="inline-flex items-center gap-2 rounded-full bg-aqua px-5 py-3 font-semibold text-ink" href={project.github}>
              GitHub <Github size={17} />
            </a>
            {project.demo ? (
              <a className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white light:border-ink/15 light:text-ink" href={project.demo}>
                Live Demo <ExternalLink size={17} />
              </a>
            ) : null}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <CaseBlock title="Problem Statement" body={project.problem} />
          <CaseBlock title="Objective" body={project.objective} />
        </section>

        <section className="glass mt-8 rounded-3xl p-6">
          <h2 className="font-display text-3xl font-semibold text-white light:text-ink">Architecture Diagram</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-6">
            {project.workflow.map((step, index) => (
              <div className="relative rounded-2xl border border-white/10 bg-white/8 p-4 text-center text-sm font-semibold text-slate-100 light:bg-white light:text-ink" key={step}>
                <span className="mb-2 block text-aqua">0{index + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <ListBlock title="Tools Used" items={project.tools} />
          <ListBlock title="Challenges" items={project.challenges} />
          <ListBlock title="Solutions" items={project.solutions} />
          <ListBlock title="Lessons Learned" items={project.lessons} />
          <ListBlock title="Future Improvements" items={project.future} />
          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-2xl font-semibold text-white light:text-ink">Screenshots</h2>
            {project.screenshots && project.screenshots.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.screenshots.map((src: string) => (
                  <div key={src} className="overflow-hidden rounded-2xl border border-white/10">
                    <Image src={src} alt="screenshot" width={800} height={480} className="w-full object-cover" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid h-56 place-items-center rounded-2xl border border-dashed border-white/20 bg-white/8 text-center text-sm text-slate-300 light:bg-white/70 light:text-slate-700">
                Replace this placeholder with dashboard, notebook, or demo screenshots. Place images in `public/assets/` and add their paths to `project.screenshots` in `lib/content.ts`.
              </div>
            )}
          </div>
        </section>
        <AnimatedCursor />
      </main>
    </>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <h2 className="font-display text-2xl font-semibold text-white light:text-ink">{title}</h2>
      <p className="mt-4 leading-7 text-slate-300 light:text-slate-700">{body}</p>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="glass rounded-3xl p-6">
      <h2 className="font-display text-2xl font-semibold text-white light:text-ink">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300 light:text-slate-700">
        {items.map((item) => (
          <li className="rounded-2xl bg-white/8 p-3 light:bg-white/70" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

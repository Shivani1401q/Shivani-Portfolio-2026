import { AnimatedCursor } from "@/components/AnimatedCursor";
import { EasterEggs } from "@/components/EasterEggs";
import { Nav } from "@/components/Nav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AboutTimeline } from "@/components/sections/AboutTimeline";
import { AiStudio } from "@/components/sections/AiStudio";
import { Hero } from "@/components/sections/Hero";
import { LlmJourney } from "@/components/sections/LlmJourney";
import { ContactSection, PhilosophyJournalAchievements, TechStackAndRecruiter } from "@/components/sections/MoreSections";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import ScrollToHashClient from "@/components/ScrollToHashClient";
import { SkillsDashboard } from "@/components/sections/SkillsDashboard";

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollToHashClient />
      <ThemeToggle />
      <AnimatedCursor />
      <EasterEggs />
      <main id="main">
        <Hero />
        <AboutTimeline />
        <ProjectsShowcase />
        <AiStudio />
        <LlmJourney />
        <SkillsDashboard />
        <PhilosophyJournalAchievements />
        <TechStackAndRecruiter />
        <ContactSection />
      </main>
        <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-400 light:text-slate-600">
        Shivani — Cybersecurity & Data. Built for learning, building, and protecting.
      </footer>
    </>
  );
}

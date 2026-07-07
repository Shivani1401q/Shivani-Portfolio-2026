"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Section } from "@/components/Section";
import { videos } from "@/lib/content";

export function AiStudio() {
  return (
    <Section id="ai-studio" eyebrow="AI Studio" title="NotebookLM videos that turn learning into teachable stories.">
      <div className="grid gap-6 lg:grid-cols-3">
        {videos.map((video, index) => (
          <motion.article
            className="glass overflow-hidden rounded-3xl"
            key={video.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Image src={video.thumbnail} alt="" width={640} height={360} className="h-48 w-full object-cover" />
            <div className="p-5">
              <div className="aspect-video overflow-hidden rounded-2xl border border-white/10">
                {typeof video.embed === "string" && video.embed.endsWith(".mp4") ? (
                  <video className="h-full w-full" controls>
                    <source src={video.embed} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    className="h-full w-full"
                    src={video.embed}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white light:text-ink">{video.title}</h3>
              <p className="mt-2 text-sm text-coral">{video.date}</p>
              <p className="mt-3 leading-7 text-slate-300 light:text-slate-700">{video.description}</p>
              <p className="mt-4 text-sm text-aqua">Prompting approach</p>
              <p className="mt-1 text-sm leading-6 text-slate-300 light:text-slate-700">{video.prompting}</p>
              <p className="mt-3 text-sm text-lime">Key learning: {video.learning}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

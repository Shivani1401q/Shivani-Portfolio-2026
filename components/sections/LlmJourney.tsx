"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Boxes, Database, MessageSquareText, Network, WandSparkles } from "lucide-react";
import { Section } from "@/components/Section";

const topics = [
  { title: "Transformers", icon: Network, text: "Understanding attention, context, tokens, and why modern AI can reason across text." },
  { title: "Prompt Engineering", icon: MessageSquareText, text: "Practicing clear task framing, examples, constraints, and iteration." },
  { title: "Embeddings", icon: Boxes, text: "Learning how text becomes searchable meaning for retrieval and clustering." },
  { title: "Vector Databases", icon: Database, text: "Exploring how AI applications remember and retrieve relevant information." },
  { title: "AI Applications", icon: WandSparkles, text: "Mapping LLMs into education, analytics, support, and productivity workflows." },
  { title: "NotebookLM", icon: BrainCircuit, text: "Using source-grounded AI to learn faster and explain concepts better." }
];

export function LlmJourney() {
  return (
    <Section id="llm-journey" eyebrow="LLM Learning Journey" title="From curiosity to useful AI workflows.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <motion.div
              className="glass rounded-3xl p-6"
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-aqua/15 text-aqua">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white light:text-ink">{topic.title}</h3>
              <p className="mt-3 leading-7 text-slate-300 light:text-slate-700">{topic.text}</p>
            </motion.div>
          );
        })}
      </div>
      <div className="glass mt-8 rounded-3xl p-6">
        <p className="text-lg leading-8 text-slate-200 light:text-slate-700">
          Future AI learning goals: build retrieval demos, connect LLMs with data workflows, study evaluation, and create source-grounded tools that help people learn more clearly.
        </p>
      </div>
    </Section>
  );
}

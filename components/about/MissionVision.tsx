"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const cards = [
  {
    title: "Our Mission",
    text: "To deliver timeless essentials with uncompromising quality. We design for the modern individual who values substance over flash, fit over fashion.",
  },
  {
    title: "Our Vision",
    text: "To become the global benchmark for modern minimalism — proving that simplicity, when executed with precision, is the ultimate luxury.",
  },
];

export function MissionVision() {
  return (
    <section className="py-24 bg-neutral-50">
      <Container>
        <div className="grid gap-8 md:grid-cols-2">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-xl bg-white p-8 shadow-sm border border-neutral-200 space-y-3"
            >
              <h2 className="text-2xl font-semibold">{card.title}</h2>
              <p className="text-neutral-600 leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

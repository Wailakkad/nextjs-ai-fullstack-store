"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const values = [
  {
    num: "01",
    title: "Sustainability",
    text: "We minimize waste at every stage — from fabric cutting to packaging — and use only responsibly sourced materials.",
  },
  {
    num: "02",
    title: "Transparency",
    text: "We share exactly where and how each piece is made. No marketing fluff. Full traceability from mill to finished garment.",
  },
  {
    num: "03",
    title: "Innovation",
    text: "We continuously refine our patterns, fits, and fabrics. Every season brings measured improvements, not fleeting trends.",
  },
  {
    num: "04",
    title: "Community",
    text: "Every LUXE customer is part of a movement toward intentional living. We build connections, not just a customer base.",
  },
];

export function ValuesSection() {
  return (
    <section className="py-24 bg-neutral-50">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {values.map((v, i) => (
            <motion.div
              key={v.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative border-t border-neutral-300 pt-8"
            >
              <span className="absolute -top-6 left-0 text-7xl font-bold text-neutral-200 select-none">
                {v.num}
              </span>
              <div className="relative space-y-2">
                <h3 className="text-xl font-semibold">{v.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{v.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

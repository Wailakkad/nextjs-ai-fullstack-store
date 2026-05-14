"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/home/Section";

const logos = [
  "VOGUE",
  "GQ",
  "ELLE",
  "HARPER'S",
  "WWD",
];

export function TrustStrip() {
  return (
    <Section className="py-16 bg-neutral-50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="space-y-8 text-center"
      >
        <p className="text-sm font-medium text-neutral-500">
          Trusted by 12,000+ customers worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {logos.map((name) => (
            <span
              key={name}
              className="text-sm font-bold tracking-[0.25em] text-neutral-300"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

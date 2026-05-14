"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/home/Section";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  return (
    <Section className="bg-neutral-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-lg text-center space-y-6"
      >
        <h2 className="text-4xl font-semibold">Join the Inner Circle.</h2>
        <p className="text-neutral-600">
          Be the first to know about new drops, exclusive offers, and early
          access to limited collections.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-3"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900"
          />
          <Button type="submit" className="shrink-0">
            Subscribe
          </Button>
        </form>
      </motion.div>
    </Section>
  );
}

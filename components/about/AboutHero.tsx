"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function AboutHero() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center space-y-8"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Our Story
          </span>
          <h1 className="text-6xl font-semibold tracking-tight md:text-7xl">
            Redefining Modern Essentials.
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-neutral-600">
            At LUXE, we believe true luxury lies in simplicity. Every piece is
            designed with intention, free of trends — made to be worn, loved,
            and passed down.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 overflow-hidden rounded-xl bg-neutral-100"
        >
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80"
            alt="LUXE editorial"
            className="aspect-[2/1] w-full object-cover md:aspect-[3/1]"
          />
        </motion.div>
      </Container>
    </section>
  );
}

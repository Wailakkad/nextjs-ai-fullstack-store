"use client";

import { motion } from "framer-motion";
import { LinkButton } from "@/components/ui/Button";

export function FinalAboutCTA() {
  return (
    <section className="bg-neutral-900 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-lg text-center space-y-6"
      >
        <h2 className="text-4xl font-semibold text-white">
          Join the Movement.
        </h2>
        <p className="text-neutral-400">
          Experience timeless minimalism. Thoughtfully designed, ethically
          made, built to last.
        </p>
        <LinkButton href="/shop" size="lg">
          Shop Collection
        </LinkButton>
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { LinkButton } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="bg-neutral-900 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-lg text-center space-y-8"
      >
        <h2 className="text-4xl font-semibold text-white">
          Redefine Your Wardrobe.
        </h2>
        <LinkButton href="/shop" size="lg">
          Shop Now
        </LinkButton>
      </motion.div>
    </section>
  );
}

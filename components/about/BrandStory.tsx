"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function BrandStory() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-16 md:grid-cols-2"
        >
          <div className="overflow-hidden rounded-xl bg-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=80"
              alt="Atelier craftsmanship"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-semibold">Built With Intention.</h2>
            <div className="space-y-4 text-neutral-600 leading-relaxed">
              <p>
                LUXE was founded on a simple belief: your wardrobe should work
                for you, not the other way around. We strip away the
                unnecessary, leaving only what matters — exceptional fabrics,
                precise construction, and timeless silhouettes.
              </p>
              <p>
                Every piece is developed in collaboration with master artisans
                who share our obsession for quality. From the mills of Japan to
                the ateliers of Italy, we source the finest materials and craft
                them with care.
              </p>
              <p>
                The result is an edit of essentials that transcend seasons.
                Clothes that gain character with age. Pieces that quietly speak
                for themselves.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

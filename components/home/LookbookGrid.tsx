"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/home/Section";

const images = [
  {
    src: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80",
    alt: "Look 1",
  },
  {
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    alt: "Look 2",
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    alt: "Look 3",
  },
  {
    src: "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?w=600&q=80",
    alt: "Look 4",
  },
];

export function LookbookGrid() {
  return (
    <Section>
      <h2 className="mb-12 text-4xl font-semibold">Follow the Look</h2>
      <div className="grid grid-cols-2 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
              <span className="rounded-full bg-white px-5 py-2 text-xs font-medium uppercase tracking-wider text-neutral-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View Look
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

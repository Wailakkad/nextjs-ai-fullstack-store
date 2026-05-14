"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Layers, Leaf, Scissors } from "lucide-react";

const items = [
  {
    icon: Layers,
    title: "Premium Materials",
    text: "We source the finest fabrics — Japanese denim, Italian wool, Egyptian cotton — selected for durability and feel.",
  },
  {
    icon: Leaf,
    title: "Ethical Production",
    text: "Our partner factories uphold fair wages, safe conditions, and sustainable practices certified by global standards.",
  },
  {
    icon: Scissors,
    title: "Precision Tailoring",
    text: "Each garment is cut and sewn by skilled artisans. Pattern engineering ensures a fit that flatters every body.",
  },
];

export function Craftsmanship() {
  return (
    <section className="py-24">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center text-4xl font-semibold"
        >
          Crafted to Last.
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100">
                  <Icon className="h-6 w-6 text-neutral-900" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

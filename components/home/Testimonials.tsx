"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Section } from "@/components/home/Section";

const testimonials = [
  {
    name: "Alexandra Chen",
    avatar: "AC",
    rating: 5,
    text: "The quality is unmatched. Every piece feels deliberate and well-crafted. My wardrobe has never felt more cohesive.",
  },
  {
    name: "Marcus Rivera",
    avatar: "MR",
    rating: 5,
    text: "Finally, a brand that understands minimalism isn't about sacrificing comfort. The Japanese Loopwheel Tee is perfect.",
  },
  {
    name: "Sophie Laurent",
    avatar: "SL",
    rating: 5,
    text: "I've been searching for the perfect overcoat for years. LUXE delivered. The fit, the fabric — everything exceeds expectations.",
  },
];

export function Testimonials() {
  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-xl border border-neutral-200 bg-white p-6 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-600">
                {t.avatar}
              </div>
              <span className="text-sm font-medium">{t.name}</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className="h-4 w-4 fill-neutral-900 text-neutral-900"
                />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-neutral-600">{t.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

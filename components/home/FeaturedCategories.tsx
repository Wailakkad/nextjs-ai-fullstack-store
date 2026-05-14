"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/home/Section";

const categories = [
  {
    title: "Jackets",
    slug: "jackets",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
  },
  {
    title: "Essentials",
    slug: "essentials",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  },
  {
    title: "New Arrivals",
    slug: "",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
  },
];

export function FeaturedCategories() {
  return (
    <Section>
      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              href={cat.slug ? `/shop?category=${cat.slug}` : "/shop"}
              className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-neutral-100"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <h3 className="absolute bottom-6 left-6 text-2xl font-semibold text-white">
                {cat.title}
              </h3>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

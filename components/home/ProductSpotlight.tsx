"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/home/Section";
import { LinkButton } from "@/components/ui/Button";
import { products } from "@/constants/products";

const spotlight = products[4];

export function ProductSpotlight() {
  return (
    <Section className="bg-neutral-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid items-center gap-12 md:grid-cols-2"
      >
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-100">
          <img
            src={spotlight.images[0]}
            alt={spotlight.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-semibold">{spotlight.name}</h2>
          <p className="text-lg text-neutral-600">{spotlight.description}</p>
          <p className="text-2xl font-semibold">${spotlight.price}</p>
          <LinkButton href={`/product/${spotlight.slug}`}>
            View Details
          </LinkButton>
        </div>
      </motion.div>
    </Section>
  );
}

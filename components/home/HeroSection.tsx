"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button, LinkButton } from "@/components/ui/Button";
import { products } from "@/constants/products";

const featured = products[0];
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function HeroSection() {
  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-16 md:grid-cols-2"
        >
          <div className="space-y-8">
            <motion.span
              variants={childVariants}
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500"
            >
              New Season 2026
            </motion.span>
            <motion.h1
              variants={childVariants}
              className="text-7xl font-semibold tracking-tight md:text-8xl"
            >
              Elevated
              <br />
              Essentials.
            </motion.h1>
            <motion.p
              variants={childVariants}
              className="max-w-md text-lg text-neutral-600"
            >
              Refined wardrobe staples crafted for those who value quality over
              quantity. Every piece, intentional.
            </motion.p>
            <motion.div
              variants={childVariants}
              className="flex flex-wrap gap-4"
            >
              <LinkButton href="/shop" size="lg">
                Shop Collection
              </LinkButton>
              <Button variant="ghost" size="lg">
                Explore Lookbook
              </Button>
            </motion.div>
          </div>

          <motion.div
            variants={childVariants}
            className="relative"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-100">
              <motion.img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
                alt="Elevated essentials"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              className="absolute -bottom-6 -left-6 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg md:p-5"
            >
              <div className="flex items-center gap-4">
                <div className="aspect-square w-14 overflow-hidden rounded-lg bg-neutral-100 md:w-16">
                  <img
                    src={featured.images[0]}
                    alt={featured.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    {featured.name}
                  </p>
                  <p className="text-sm font-semibold text-neutral-900">
                    ${featured.price}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

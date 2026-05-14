"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Section } from "@/components/home/Section";

const props = [
  {
    icon: Truck,
    title: "Free Worldwide Shipping",
    desc: "On all orders over $150. Delivered within 3–5 business days.",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    desc: "Not satisfied? Return any item within 30 days for a full refund.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "256-bit SSL encryption. Your data is always protected.",
  },
];

export function ValueProps() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-3">
        {props.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                <Icon className="h-5 w-5 text-neutral-900" />
              </div>
              <h3 className="mb-2 text-base font-semibold">{p.title}</h3>
              <p className="text-sm text-neutral-600">{p.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

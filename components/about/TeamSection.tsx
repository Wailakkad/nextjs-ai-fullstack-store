"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const team = [
  {
    name: "Isabelle Moreau",
    role: "Creative Director",
    text: "Former head of design at a Parisian fashion house. Isabelle brings decades of editorial vision to every collection.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
  },
  {
    name: "James Keller",
    role: "Head of Product",
    text: "With a background in textile engineering, James ensures every garment meets exacting standards of construction and durability.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Aiko Tanaka",
    role: "Sustainability Lead",
    text: "Aiko oversees our ethical supply chain, forging direct partnerships with mills and factories that share our values.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export function TeamSection() {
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
          The People Behind LUXE
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group text-center space-y-4"
            >
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-neutral-100 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-sm font-medium text-neutral-500">
                  {member.role}
                </p>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                {member.text}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

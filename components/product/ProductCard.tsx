"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="overflow-hidden rounded-xl bg-neutral-100 transition-shadow duration-300 group-hover:shadow-xl">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="space-y-2 p-4">
            <h3 className="text-sm font-medium text-neutral-900">
              {product.name}
            </h3>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(product.rating)
                        ? "fill-neutral-900 text-neutral-900"
                        : "fill-neutral-200 text-neutral-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-neutral-500">
                ({product.reviews})
              </span>
            </div>
            <p className="text-sm font-semibold text-neutral-900">
              ${product.price}
            </p>
            {product.isNew && (
              <span className="inline-block rounded-full bg-neutral-900 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                New
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

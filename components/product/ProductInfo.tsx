"use client";

import { useState } from "react";
import { Star, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
    setQuantity(1);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col justify-center space-y-6"
    >
      <div className="space-y-2">
        {product.isNew && (
          <span className="inline-block rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white">
            New Arrival
          </span>
        )}
        <h1 className="text-4xl font-semibold">{product.name}</h1>
        <p className="text-neutral-600">{product.description}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.round(product.rating)
                  ? "fill-neutral-900 text-neutral-900"
                  : "fill-neutral-200 text-neutral-200"
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-neutral-500">
          {product.rating} ({product.reviews} reviews)
        </span>
      </div>

      <p className="text-2xl font-semibold">${product.price}</p>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-neutral-600">Quantity</span>
        <div className="flex items-center gap-3 rounded-xl border border-neutral-300 px-3 py-2">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="text-neutral-600 transition-colors hover:text-neutral-900 disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[1.5rem] text-center text-sm font-medium">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="text-neutral-600 transition-colors hover:text-neutral-900"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <Button
        size="lg"
        className="w-fit"
        onClick={handleAdd}
        disabled={added}
      >
        {added ? "Added to Cart" : "Add to Cart"}
      </Button>
    </motion.div>
  );
}

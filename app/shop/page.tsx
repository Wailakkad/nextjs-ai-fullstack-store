"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/constants/products";

const categories = ["All", "Jackets", "Shirts", "Hoodies", "Essentials"];

export default function ShopPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? products
      : products.filter(
          (p) => p.category === active.toLowerCase()
        );

  return (
    <section className="py-24">
      <Container>
        <h1 className="text-4xl font-semibold">Shop</h1>

        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <ProductGrid products={filtered} />
        </div>
      </Container>
    </section>
  );
}

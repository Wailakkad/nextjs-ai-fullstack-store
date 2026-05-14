"use client";

import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/layout/Container";

export function Navbar() {
  const { count, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold tracking-widest text-neutral-900"
          >
            LUXE
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/shop"
              className="relative text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="relative text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full"
            >
              About
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="text-neutral-600 transition-colors hover:text-neutral-900"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={openCart}
              aria-label="Shopping bag"
              className="relative text-neutral-600 transition-colors hover:text-neutral-900"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-medium text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}

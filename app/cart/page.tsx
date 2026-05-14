"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button, LinkButton } from "@/components/ui/Button";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, clearCart } = useCart();

  return (
    <section className="py-24">
      <Container>
        <h1 className="text-4xl font-semibold">Your Cart</h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 flex flex-col items-center gap-6 text-center"
          >
            <p className="text-neutral-500">Your cart is empty.</p>
            <LinkButton href="/shop" variant="outline">
              Continue Shopping
            </LinkButton>
          </motion.div>
        ) : (
          <div className="mt-12 grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
              <div className="mt-4">
                <button
                  onClick={clearCart}
                  className="text-sm text-neutral-500 transition-colors hover:text-red-500"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="h-fit rounded-xl border border-neutral-200 p-6 space-y-4">
              <h2 className="text-lg font-semibold">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              <div className="border-t border-neutral-200 pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <LinkButton size="lg" className="w-full" href="/checkout">
                Checkout
              </LinkButton>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

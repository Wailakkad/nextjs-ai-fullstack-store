"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button, LinkButton } from "@/components/ui/Button";
import { CartItemRow } from "@/components/cart/CartItemRow";

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const drawerVariants = {
  hidden: { x: "100%" },
  visible: { x: 0 },
};

export function CartDrawer() {
  const { items, count, subtotal, cartOpen, closeCart } = useCart();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="cart-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40"
          />

          <motion.aside
            key="cart-drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
              <h2 className="text-lg font-semibold">
                Cart{count > 0 && ` (${count})`}
              </h2>
              <button
                onClick={closeCart}
                className="text-neutral-500 transition-colors hover:text-neutral-900"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-neutral-500">Your cart is empty.</p>
                <LinkButton href="/shop" variant="outline" onClick={closeCart}>
                  Continue Shopping
                </LinkButton>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  {items.map((item) => (
                    <CartItemRow key={item.id} item={item} />
                  ))}
                </div>

                <div className="border-t border-neutral-200 px-6 py-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-600">
                      Subtotal
                    </span>
                    <span className="text-lg font-semibold">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <LinkButton
                    size="lg"
                    className="w-full"
                    href="/checkout"
                    onClick={closeCart}
                  >
                    Checkout
                  </LinkButton>
                  <LinkButton
                    variant="outline"
                    size="sm"
                    className="w-full"
                    href="/cart"
                    onClick={closeCart}
                  >
                    View Cart
                  </LinkButton>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

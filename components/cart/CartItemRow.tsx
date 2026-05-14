"use client";

import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import type { CartItem } from "@/types";
import { useCart } from "@/context/CartContext";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-6 border-b border-neutral-200 last:border-b-0">
      <Link
        href={`/product/${item.slug}`}
        className="aspect-square w-24 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:w-28"
      >
        <img
          src={item.images[0]}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between">
          <div>
            <Link
              href={`/product/${item.slug}`}
              className="text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-600"
            >
              {item.name}
            </Link>
            <p className="mt-0.5 text-sm text-neutral-500">${item.price}</p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-neutral-400 transition-colors hover:text-red-500"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-neutral-300 px-2 py-1">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="text-neutral-600 transition-colors hover:text-neutral-900 disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[1.25rem] text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="text-neutral-600 transition-colors hover:text-neutral-900"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-sm font-semibold text-neutral-900">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

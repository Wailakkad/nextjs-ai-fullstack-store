"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button, LinkButton } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

const SHIPPING = 10;

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  cardNumber: string;
  expDate: string;
  cvc: string;
}

const initial: FormData = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postalCode: "",
  cardNumber: "",
  expDate: "",
  cvc: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = subtotal + SHIPPING;

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};

    if (!form.email.trim()) next.email = "Email is required";
    if (!form.firstName.trim()) next.firstName = "Required";
    if (!form.lastName.trim()) next.lastName = "Required";
    if (!form.address.trim()) next.address = "Required";
    if (!form.city.trim()) next.city = "Required";
    if (!form.postalCode.trim()) next.postalCode = "Required";
    if (!form.cardNumber.trim()) next.cardNumber = "Required";
    if (!form.expDate.trim()) next.expDate = "Required";
    if (!form.cvc.trim()) next.cvc = "Required";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    clearCart();
    setSubmitted(true);
    setTimeout(() => router.push("/"), 3000);
  }

  if (submitted) {
    return (
      <section className="py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg text-center space-y-6"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-900">
              <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-semibold">Order Confirmed</h1>
            <p className="text-neutral-600">
              Thank you for your purchase. You&apos;ll receive a confirmation email shortly.
            </p>
            <p className="text-sm text-neutral-500">Redirecting to homepage…</p>
          </motion.div>
        </Container>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="py-24">
        <Container>
          <div className="mx-auto max-w-lg text-center space-y-6">
            <h1 className="text-4xl font-semibold">Checkout</h1>
            <p className="text-neutral-500">Your cart is empty.</p>
            <LinkButton href="/shop" variant="outline">
              Continue Shopping
            </LinkButton>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-24">
      <Container>
        <h1 className="mb-16 text-4xl font-semibold">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-16 lg:grid-cols-5">
            <div className="space-y-12 lg:col-span-3">
              <fieldset>
                <legend className="mb-6 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                  Contact Information
                </legend>
                <div className="space-y-4">
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => set("email", v)}
                    error={errors.email}
                    placeholder="you@example.com"
                  />
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-6 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                  Shipping Address
                </legend>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={form.firstName}
                    onChange={(v) => set("firstName", v)}
                    error={errors.firstName}
                  />
                  <Input
                    label="Last Name"
                    value={form.lastName}
                    onChange={(v) => set("lastName", v)}
                    error={errors.lastName}
                  />
                </div>
                <div className="mt-4 space-y-4">
                  <Input
                    label="Address"
                    value={form.address}
                    onChange={(v) => set("address", v)}
                    error={errors.address}
                    placeholder="Street address"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      value={form.city}
                      onChange={(v) => set("city", v)}
                      error={errors.city}
                    />
                    <Input
                      label="Postal Code"
                      value={form.postalCode}
                      onChange={(v) => set("postalCode", v)}
                      error={errors.postalCode}
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-6 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                  Payment
                </legend>
                <div className="space-y-4">
                  <Input
                    label="Card Number"
                    value={form.cardNumber}
                    onChange={(v) => set("cardNumber", v)}
                    error={errors.cardNumber}
                    placeholder="4242 4242 4242 4242"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date"
                      value={form.expDate}
                      onChange={(v) => set("expDate", v)}
                      error={errors.expDate}
                      placeholder="MM/YY"
                    />
                    <Input
                      label="CVC"
                      value={form.cvc}
                      onChange={(v) => set("cvc", v)}
                      error={errors.cvc}
                      placeholder="123"
                    />
                  </div>
                </div>
              </fieldset>
            </div>

            <aside className="lg:col-span-2">
              <div className="sticky top-28 rounded-xl border border-neutral-200 p-6 space-y-5">
                <h2 className="text-lg font-semibold">Order Summary</h2>

                <div className="space-y-3 text-sm">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-neutral-600">
                      <span className="truncate pr-4">
                        {item.name} <span className="text-neutral-400">&times;{item.quantity}</span>
                      </span>
                      <span className="shrink-0 font-medium text-neutral-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-neutral-200 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span>${SHIPPING.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-neutral-200 pt-4 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Place Order
                </Button>
              </div>
            </aside>
          </div>
        </form>
      </Container>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-neutral-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900 ${
          error ? "border-red-400" : "border-neutral-300"
        }`}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

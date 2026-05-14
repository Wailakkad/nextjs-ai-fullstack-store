import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <Container className="py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link
            href="/"
            className="text-lg font-semibold tracking-widest text-neutral-900"
          >
            LUXE
          </Link>
          <p className="text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} LUXE. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/about"
              className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              About
            </Link>
            <Link
              href="/shop"
              className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              Shop
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

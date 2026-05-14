"use client";

import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ValueProps } from "@/components/home/ValueProps";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { LookbookGrid } from "@/components/home/LookbookGrid";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Section, SectionHeading } from "@/components/home/Section";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/constants/products";

const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <FeaturedCategories />

      <TrustStrip />

      <Section>
        <SectionHeading
          title="New Arrivals"
          action={
            <Link
              href="/shop"
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
            >
              View All
            </Link>
          }
        />
        <ProductGrid products={newArrivals} />
      </Section>

      <Section className="bg-neutral-50">
        <SectionHeading
          title="Best Sellers"
          action={
            <Link
              href="/shop"
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
            >
              View All
            </Link>
          }
        />
        <ProductGrid products={bestSellers} />
      </Section>

      <ValueProps />

      <ProductSpotlight />

      <Testimonials />

      <Newsletter />

      <LookbookGrid />

      <FinalCTA />
    </>
  );
}

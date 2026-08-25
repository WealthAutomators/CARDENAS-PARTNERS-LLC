"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="border-b border-border py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
              NEW ARRIVALS
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">The latest additions to the collection.</p>
          </div>
          <Link
            href="/new-arrivals"
            className="font-[family-name:var(--font-dm-sans)] text-xs font-medium uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
          >
            View all →
          </Link>
        </div>
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}

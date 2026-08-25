"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const [primary, secondary, tertiary, supporting] = products;

  return (
    <section className="border-b border-border py-16 md:py-20">
      <Container>
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Featured
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
              {featuredCollection.title}
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">{featuredCollection.description}</p>
          </div>
          <Link
            href={`/categories/${featuredCollection.categorySlug}`}
            className="font-[family-name:var(--font-dm-sans)] text-xs font-medium uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
          >
            View collection →
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[4/5] overflow-hidden border border-border lg:col-span-6 lg:aspect-auto lg:min-h-[560px]">
            <Image
              src={featuredCollection.bannerImage}
              alt={featuredCollection.title}
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:content-start">
            {primary && <ProductCard product={primary} />}
            {secondary && <ProductCard product={secondary} />}
            {tertiary && (
              <div className="sm:col-span-1">
                <ProductCard product={tertiary} />
              </div>
            )}
            {supporting && (
              <div className="sm:col-span-1 sm:max-w-[85%] sm:self-end">
                <ProductCard product={supporting} />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

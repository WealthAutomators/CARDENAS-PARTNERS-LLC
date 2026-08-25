"use client";

import { useState } from "react";
import Link from "next/link";
import { bestSellerTabs, homepageBestsellerSlugs } from "@/data/homepage";
import { getBestsellerProducts, getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { cn } from "@/lib/utils";

export function BestSellers() {
  const [activeTab, setActiveTab] = useState("all");
  const curatedBestsellers = getProductsBySlugs(homepageBestsellerSlugs);
  const bestsellers = getBestsellerProducts();

  const filtered =
    activeTab === "all"
      ? curatedBestsellers
      : bestsellers.filter((p) => p.categorySlug === activeTab).slice(0, 4);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="border-b border-border py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
            MOST LOVED
          </h2>
          <Link
            href="/best-sellers"
            className="font-[family-name:var(--font-dm-sans)] text-xs font-medium uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-x-1 gap-y-2 border-b border-border">
          {bestSellerTabs.map((tab) => (
            <button
              key={tab.slug}
              onClick={() => setActiveTab(tab.slug)}
              className={cn(
                "font-[family-name:var(--font-dm-sans)] border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                activeTab === tab.slug
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground">No bestsellers in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {featured && (
              <div className="col-span-2 row-span-1">
                <ProductCard product={featured} className="h-full" featured />
              </div>
            )}
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

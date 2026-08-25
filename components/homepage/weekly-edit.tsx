"use client";

import Image from "next/image";
import Link from "next/link";
import { weeklyEditThemes } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function WeeklyEdit() {
  return (
    <section className="border-b border-border bg-muted/40 py-16 md:py-20">
      <Container>
        <div className="mb-12 max-w-xl">
          <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Signature
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
            THIS WEEK&apos;S PICKS
          </h2>
        </div>

        <div className="space-y-16 md:space-y-20">
          {weeklyEditThemes.map((theme, index) => {
            const products = getProductsBySlugs(theme.productSlugs);
            const isReversed = index === 1;
            const isCompact = index === 2;

            return (
              <article
                key={theme.id}
                className={
                  isCompact
                    ? "grid gap-8 border border-border bg-card p-6 md:grid-cols-3 md:p-8"
                    : "grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
                }
              >
                <div
                  className={
                    isCompact
                      ? "relative aspect-[4/3] overflow-hidden md:col-span-1"
                      : `relative min-h-[280px] overflow-hidden border border-border lg:col-span-5 ${
                          isReversed ? "lg:order-2" : ""
                        }`
                  }
                >
                  <Image
                    src={theme.image}
                    alt={theme.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>

                <div
                  className={
                    isCompact
                      ? "flex flex-col justify-center md:col-span-2"
                      : `flex flex-col justify-center lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`
                  }
                >
                  <h3 className="font-display text-2xl font-medium tracking-tight text-primary md:text-3xl">
                    {theme.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {theme.description}
                  </p>

                  <ul className="mt-6 divide-y divide-border border-y border-border">
                    {products.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.slug}`}
                          className="flex items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-accent"
                        >
                          <span className="font-medium">{product.name}</span>
                          <span className="shrink-0 text-muted-foreground">
                            {formatPrice(product.salePrice ?? product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Button asChild variant="outline" size="sm">
                      <Link href={theme.href}>Explore</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

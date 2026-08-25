"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

const homepageCategorySlugs = [
  "electronics",
  "home-kitchen",
  "bathroom",
  "beauty",
  "office-supplies",
  "baby-products",
  "sports-outdoors",
  "outdoor",
  "travel",
  "pet-supplies",
  "toys-games",
  "health-wellness",
];

export function CategoryCarousel() {
  const homepageCategories = homepageCategorySlugs
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c): c is (typeof categories)[number] => Boolean(c));

  return (
    <section className="border-b border-border py-16 md:py-20">
      <Container>
        <div className="mb-10 md:mb-14">
          <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Index
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
            SHOP BY CATEGORY
          </h2>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {homepageCategories.map((category, index) => (
            <li key={category.id}>
              <Link
                href={`/categories/${category.slug}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 transition-colors md:grid-cols-[minmax(0,1fr)_180px_auto] md:gap-8 md:py-6"
              >
                <div className="flex items-baseline gap-4 md:gap-8">
                  <span className="font-[family-name:var(--font-dm-sans)] hidden text-[11px] tracking-[0.16em] text-muted-foreground sm:inline">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-medium tracking-tight text-primary transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                    {category.name}
                  </span>
                </div>

                <div className="relative hidden h-16 w-[180px] overflow-hidden opacity-0 transition-all duration-500 group-hover:opacity-100 md:block">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="180px"
                  />
                </div>

                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

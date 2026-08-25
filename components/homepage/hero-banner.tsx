"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <Container className="py-10 md:py-14 lg:py-16">
        <div className="relative grid items-end gap-8 lg:grid-cols-12 lg:gap-6">
          <motion.div
            className="relative z-10 lg:col-span-5 lg:pb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              CARDENAS / ISSUE 01
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[0.95] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              {slide.headline}
            </h1>
            <p className="mt-4 font-[family-name:var(--font-dm-sans)] text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              A CURATED COLLECTION FOR EVERYDAY LIVING.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="default">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="outline">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>

          <motion.div
            className="relative lg:col-span-7"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[16/11]">
              <Image
                src={slide.image}
                alt={slide.headline}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute -left-2 top-1/4 hidden origin-left -rotate-90 font-[family-name:var(--font-dm-sans)] text-[10px] font-medium uppercase tracking-[0.35em] text-muted-foreground lg:block"
            >
              Everyday · Curated · Living
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

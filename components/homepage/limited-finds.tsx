"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { dealsEndTime, limitedFindSlug } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Button } from "@/components/ui/button";
import { formatPrice, calculateDiscount } from "@/lib/format";

export function LimitedFinds() {
  const product = getProductBySlug(limitedFindSlug);
  const { addToCart } = useCart();

  if (!product) return null;

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discount = hasDiscount ? calculateDiscount(product.price, product.salePrice!) : 0;

  return (
    <section className="border-b border-border bg-primary py-16 text-white md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4]">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-medium uppercase tracking-[0.28em] text-highlight">
              Limited find
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight md:text-5xl">
              FOR A LIMITED TIME
            </h2>
            <Link
              href={`/product/${product.slug}`}
              className="mt-6 block font-[family-name:var(--font-dm-sans)] text-lg font-medium tracking-wide text-white/95 underline-offset-4 hover:underline md:text-xl"
            >
              {product.name}
            </Link>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-semibold text-highlight">
                    {formatPrice(product.salePrice!)}
                  </span>
                  <span className="text-base text-white/50 line-through">{formatPrice(product.price)}</span>
                  <span className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-[0.14em] text-white/70">
                    Save {discount}%
                  </span>
                </>
              ) : (
                <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
              )}
            </div>

            <div className="mt-8">
              <p className="mb-3 font-[family-name:var(--font-dm-sans)] text-[11px] uppercase tracking-[0.18em] text-white/55">
                Ends in
              </p>
              <CountdownTimer endTime={dealsEndTime} variant="dark" />
            </div>

            <Button
              size="lg"
              className="mt-10 bg-accent text-white hover:bg-accent/90"
              onClick={() => addToCart(product)}
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

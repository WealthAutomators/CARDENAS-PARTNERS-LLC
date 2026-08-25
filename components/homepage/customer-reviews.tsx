"use client";

import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const [featured, ...rest] = testimonials;

  return (
    <section className="border-b border-border py-16 md:py-20">
      <Container>
        <div className="mb-12 max-w-xl">
          <h2 className="font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
            FROM OUR CUSTOMERS
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {featured && (
            <blockquote className="border border-border bg-card p-8 md:p-10 lg:col-span-5">
              <StarRating rating={featured.rating} showCount={false} size="md" />
              <p className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight text-primary md:text-3xl">
                &ldquo;{featured.text}&rdquo;
              </p>
              <footer className="mt-8">
                <p className="font-[family-name:var(--font-dm-sans)] text-sm font-medium">{featured.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{featured.location}</p>
                {featured.product && (
                  <p className="mt-2 text-xs uppercase tracking-[0.12em] text-secondary">
                    Purchased: {featured.product}
                  </p>
                )}
              </footer>
            </blockquote>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {rest.slice(0, 4).map((t) => (
              <blockquote key={t.id} className="border-t border-border pt-5">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                {t.product && (
                  <p className="mt-1 text-xs text-muted-foreground">{t.product}</p>
                )}
              </blockquote>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

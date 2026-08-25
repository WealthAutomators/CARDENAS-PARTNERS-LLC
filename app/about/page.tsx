import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our Story">
            <p>
              {company.name} was founded to make browsing feel calmer and more intentional. We bring
              together practical products, everyday essentials, and unexpected finds in one carefully
              curated marketplace — from home and kitchen to travel, wellness, and tech.
            </p>
            <p className="mt-4">
              Based in Camas, Washington, we focus on usefulness, design, and everyday value. Every
              product in our catalog is selected with care, and our team is dedicated to a smooth
              experience from first browse to checkout.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-8 border-y border-border py-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Editorial Curation",
              desc: "A broad marketplace presented with restraint — fewer noise, clearer choices.",
            },
            {
              title: "Everyday Value",
              desc: "Practical essentials and thoughtful upgrades across sixteen categories.",
            },
            {
              title: "Customer First",
              desc: "30-day returns, responsive support, and a calm path from cart to doorstep.",
            },
          ].map(({ title, desc }) => (
            <div key={title}>
              <h3 className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-wide">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="From Our Customers" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(0, 4).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}

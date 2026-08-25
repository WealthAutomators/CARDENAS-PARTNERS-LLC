import { HeroBanner } from "@/components/homepage/hero-banner";
import { EditorialIntro } from "@/components/homepage/editorial-intro";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { WeeklyEdit } from "@/components/homepage/weekly-edit";
import { BestSellers } from "@/components/homepage/best-sellers";
import { LimitedFinds } from "@/components/homepage/limited-finds";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <EditorialIntro />
      <FeaturedCollection />
      <CategoryCarousel />
      <NewArrivals />
      <WeeklyEdit />
      <BestSellers />
      <LimitedFinds />
      <CustomerReviews />
      <AboutSection />
      <Newsletter />
    </>
  );
}

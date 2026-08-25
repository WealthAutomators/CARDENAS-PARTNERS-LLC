"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import { cn } from "@/lib/utils";
import { announcementBar } from "@/data/homepage";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-0 z-50 bg-background transition-[box-shadow,border-color] duration-300",
        scrolled ? "border-b border-border shadow-none" : "border-b border-transparent"
      )}
    >
      <div className="bg-primary px-4 py-1.5 text-center">
        <p className="font-[family-name:var(--font-dm-sans)] text-[10px] font-medium uppercase tracking-[0.22em] text-white sm:text-[11px]">
          {announcementBar}
        </p>
      </div>
      <Navbar compact={scrolled} />
    </div>
  );
}

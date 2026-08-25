"use client";

import { motion } from "framer-motion";
import { editorialIntro } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function EditorialIntro() {
  return (
    <section className="border-b border-border bg-background py-20 md:py-28 lg:py-32">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display whitespace-pre-line text-4xl font-medium leading-[1.05] tracking-tight text-primary sm:text-5xl md:text-6xl">
            {editorialIntro.heading}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {editorialIntro.text}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

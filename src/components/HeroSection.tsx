"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

export default function HeroSection() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-off-white px-4 md:min-h-[70vh] md:px-8">
      <div className="max-w-[800px] text-center">
        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-heading text-4xl font-bold tracking-tight text-black md:text-5xl lg:text-6xl"
        >
          STAPLETON ROAD GALLERY
        </motion.h1>
        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-4 text-lg text-gray md:text-2xl"
        >
          Supporting Underrepresented Artists
        </motion.p>
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/artists"
            className="inline-flex h-14 items-center justify-center rounded-lg bg-accent px-8 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
          >
            Explore Artists
          </Link>
          <Link
            href="/about"
            className="inline-flex h-14 items-center justify-center rounded-lg border-2 border-charcoal px-8 text-base font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-white"
          >
            About Our Mission
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

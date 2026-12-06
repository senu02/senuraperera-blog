"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Camera, CodeXml, Compass } from "lucide-react";

const PILLARS = [
  { icon: Camera, label: "Capture moments" },
  { icon: CodeXml, label: "Write code" },
  { icon: BookOpen, label: "Learn daily" },
  { icon: Compass, label: "Explore more" },
];

const ease = [0.22, 1, 0.36, 1];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  return (
    <section className="relative min-h-[min(92vh,1000px)] flex flex-col justify-end overflow-hidden bg-charcoal">
      {/* Slow cinematic zoom on the background photo */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
        className="absolute inset-0"
      >
        <Image
          src="/images/banner3.png"
          alt="A laptop, camera and notebook on a wooden table overlooking a valley at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </motion.div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1612]/95 via-[#1a1612]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612] via-transparent to-[#1a1612]/40" />

      <div className="container--85 relative z-10 pt-40 pb-14 lg:pb-20">
        <div className="max-w-3xl">
          <motion.div
            {...fadeUp(0.2)}
            className="inline-flex items-center gap-3 border border-light-gold/30 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-light-gold animate-pulse" />
            <span className="text--12 tracking-[0.3em] uppercase text-light-gold">
              Technology · Learning · Experiences
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.35)}
            className="text--80 !leading-[1.08] text-cream mb-8"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Thoughts on code,{" "}
            <span
              className="italic text-light-gold normal-case"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              growth
            </span>{" "}
            and the journey in between.
          </motion.h1>

          <motion.p
            {...fadeUp(0.5)}
            className="text--18 text-cream/70 max-w-xl mb-10 leading-relaxed"
          >
            A personal journal by Senura Perera on software development,
            technology, university life and the experiences that shape the way
            I see the world, plus original fiction from the library.
          </motion.p>

          <motion.div {...fadeUp(0.65)} className="flex flex-wrap items-center gap-4">
            <Link
              href="/blogs"
              className="group inline-flex items-center gap-3 bg-gold hover:bg-soft-gold text-cream text--16 pl-8 pr-6 py-4 rounded-full transition-all hover:shadow-[0_10px_40px_-10px_rgba(203,183,139,0.6)]"
            >
              Read the journal
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/novels"
              className="inline-flex items-center gap-3 border border-cream/30 hover:border-light-gold hover:text-light-gold text-cream text--16 px-8 py-4 rounded-full transition-colors"
            >
              Browse novels
            </Link>
          </motion.div>
        </div>

        {/* Pillars */}
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } } }}
          className="mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 border-t border-cream/15"
        >
          {PILLARS.map(({ icon: Icon, label }, i) => (
            <motion.li
              key={label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
              }}
              className={`flex items-center gap-4 py-6 ${
                i > 0 ? "lg:border-l lg:pl-8" : ""
              } ${i % 2 === 1 ? "border-l pl-6 lg:pl-8" : ""} border-cream/15`}
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-light-gold/40 text-light-gold shrink-0">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </span>
              <span className="text--15 text-cream/80">{label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <motion.a
        href="#featured"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.6, duration: 0.6 },
          y: { delay: 1.6, duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden lg:flex absolute right-[7.5%] bottom-36 z-10 flex-col items-center gap-3 text-cream/60 hover:text-light-gold transition-colors"
        aria-label="Scroll to featured story"
      >
        <span className="text--12 tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}

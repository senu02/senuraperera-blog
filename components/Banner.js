"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-charcoal pt--150 pb--150">
      {/* Soft gold glow accents, breathing gently */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.32, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-light-gold/10 blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container--70 relative text-center flex flex-col items-center"
      >
        <motion.span
          variants={itemVariants}
          className="text--14 tracking-[0.3em] uppercase text-light-gold mb-4"
        >
          The Journal of Senura Perera
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="text--60 text-cream mb-6"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Ideas, experiences,
          <br className="hidden md:block" /> and lessons worth sharing
        </motion.h1>

        {/* ornamental flourish */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 mb-6"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
            className="h-px bg-light-gold/50"
          />
          <span className="w-[6px] h-[6px] rotate-45 bg-gold" />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
            className="h-px bg-light-gold/50"
          />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text--18 text-ash max-w-2xl mb-10"
        >
          A personal space where I write about software development, technology,
          university life, continuous learning, and the experiences that shape
          the way I see the world.
        </motion.p>

        <motion.div
          variants={itemVariants}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          <Link
            href="/blogs"
            className="inline-block bg-gold hover:bg-soft-gold transition-colors text-cream text--16 px--40 py--15 rounded-full shadow-[0_0_0_0_rgba(142,116,75,0.4)] hover:shadow-[0_0_30px_0_rgba(142,116,75,0.35)]"
          >
            Explore my articles
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

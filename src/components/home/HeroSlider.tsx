"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const slides = [
  {
    emoji: "🥬",
    title: "Fresh from the farm to your kitchen",
    text: "Crisp vegetables and fruits, picked fresh and delivered the same day.",
    bg: "from-green-900 to-green-700",
  },
  {
    emoji: "🥛",
    title: "Dairy and daily essentials",
    text: "Milk, eggs, rice and more from stores you trust in your neighbourhood.",
    bg: "from-emerald-900 to-teal-700",
  },
  {
    emoji: "🛵",
    title: "Fast home delivery",
    text: "Order in a few clicks and track your groceries until they reach your door.",
    bg: "from-lime-900 to-green-700",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className={`relative overflow-hidden bg-linear-to-br ${slide.bg} text-white transition-colors duration-700`}>
      <div className="mx-auto grid min-h-112 max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.45 }}
          >
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{slide.title}</h1>
            <p className="mt-4 max-w-md text-lg text-white/85">{slide.text}</p>
            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-semibold text-white hover:brightness-110"
            >
              Shop Now
            </Link>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`e${index}`}
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.45 }}
            className="hidden select-none justify-center text-[10rem] md:flex"
            aria-hidden
          >
            {slide.emoji}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
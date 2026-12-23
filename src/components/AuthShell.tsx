"use client";

import { motion } from "motion/react";

const perks = [
  { icon: "🥬", title: "Farm-fresh groceries", text: "Vegetables, fruits, dairy and bakery from local stores." },
  { icon: "🚚", title: "Fast home delivery", text: "Track every order from confirmation to your door." },
  { icon: "💳", title: "Pay your way", text: "Cash on delivery or secure online payment." },
  { icon: "🤖", title: "AI shopping helper", text: "Get recipe and budget ideas from real products." },
];

const floaters = [
  { icon: "🥕", className: "right-8 top-10 text-5xl", delay: 0 },
  { icon: "🍎", className: "right-24 top-44 text-4xl", delay: 0.6 },
  { icon: "🥛", className: "bottom-24 right-10 text-5xl", delay: 1.2 },
];

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-5">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-primary via-[#166534] to-[#0f3d22] p-10 text-white lg:col-span-2 lg:block">
        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" aria-hidden />
        <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-accent/30" aria-hidden />

        {floaters.map((f) => (
          <motion.span
            key={f.icon}
            aria-hidden
            className={`absolute select-none ${f.className}`}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: f.delay }}
          >
            {f.icon}
          </motion.span>
        ))}

        <div className="relative">
          <p className="text-2xl font-bold">🧺 GreenBasket</p>
          <h2 className="mt-8 text-3xl font-bold leading-tight">
            Fresh groceries,
            <br />
            delivered to your door.
          </h2>

          <ul className="mt-10 space-y-5">
            {perks.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 * i, duration: 0.4 }}
                className="flex gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xl">
                  {p.icon}
                </span>
                <span>
                  <span className="block font-semibold">{p.title}</span>
                  <span className="text-sm text-white/75">{p.text}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </aside>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="p-6 sm:p-10 lg:col-span-3"
      >
        <p className="text-sm font-semibold text-accent lg:hidden">🧺 GreenBasket</p>
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        <p className="mt-2 text-ink/70">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </motion.div>
    </div>
  );
}
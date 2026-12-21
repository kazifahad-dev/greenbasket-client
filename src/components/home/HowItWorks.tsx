import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/home/SectionHeading";

const steps = [
  { n: "1", title: "Browse & Add", text: "Search groceries from local stores and add them to your cart." },
  { n: "2", title: "Checkout", text: "Enter your address and pay online or choose cash on delivery." },
  { n: "3", title: "Get it Delivered", text: "Track your order until the groceries arrive at your door." },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <SectionHeading title="How It Works" subtitle="Three simple steps" />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-bold text-white">
                {s.n}
              </div>
              <h3 className="mt-4 text-xl font-bold text-primary">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
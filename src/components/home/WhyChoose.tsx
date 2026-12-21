import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/home/SectionHeading";

const benefits = [
  { icon: "🥦", title: "Fresh & Quality Products", text: "Every item comes from verified local stores." },
  { icon: "💰", title: "Affordable Prices", text: "Fair prices with regular discounts and offers." },
  { icon: "🚚", title: "Fast Home Delivery", text: "Groceries at your door, tracked step by step." },
  { icon: "🔒", title: "Secure Payment System", text: "Pay safely online or with cash on delivery." },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <SectionHeading title="Why Choose GreenBasket?" subtitle="Everything you need for stress-free grocery shopping" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-sm">
              <div className="text-4xl" aria-hidden>{b.icon}</div>
              <h3 className="mt-4 text-lg font-bold text-primary">{b.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{b.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/home/SectionHeading";

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <SectionHeading title="Featured Products" subtitle="Fresh picks from our stores" />
        <ProductGrid url="/api/products?limit=8&sort=newest" emptyText="এখনো কোনো পণ্য নেই।" />
      </Reveal>
    </section>
  );
}
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSlider from "@/components/home/HeroSlider";
import HowItWorks from "@/components/home/HowItWorks";
import ShopByCategory from "@/components/home/ShopByCategory";
import SpecialOffers from "@/components/home/SpecialOffers";
import WhyChoose from "@/components/home/WhyChoose";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedProducts />
      <SpecialOffers />
      <WhyChoose />
      <ShopByCategory />
      <HowItWorks />
    </>
  );
}
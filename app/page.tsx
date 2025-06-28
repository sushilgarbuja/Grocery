import Categories from "@/components/Categories";
import FeaturedProduct from "@/components/FeaturedProduct";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import SubscribeSection from "@/components/SubscribeSection";

export default function Home() {

 

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
     <HeroSection />
      {/* Categories Section */}
      <Categories />
      {/* Featured Products Section */}
     <FeaturedProduct />
      {/* Subscribe Section */}
      <SubscribeSection />
      {/* Footer Section */}
      <FooterSection />
    </div>
  );
}
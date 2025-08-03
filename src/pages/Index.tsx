import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PopularCategories from "@/components/PopularCategories";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PopularCategories />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Index;

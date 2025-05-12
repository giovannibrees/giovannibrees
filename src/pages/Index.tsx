
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";
import CookieBanner from "@/components/CookieBanner";
import BrandLogos from "@/components/BrandLogos";
import Testimonials from "@/components/Testimonials";

const Index = () => {
  return (
    <main className="relative pt-16">
      <Navbar />
      <Hero />
      <BrandLogos />
      <Features />
      <Testimonials />
      <Download />
      <Footer />
      <CookieBanner />
      <Toaster />
    </main>
  );
};

export default Index;

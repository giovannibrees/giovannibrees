import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import SaasShowcase from "@/components/SaasShowcase";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";
import CookieBanner from "@/components/CookieBanner";

const Index = () => {
  return (
    <main className="relative w-full overflow-x-hidden pt-16"> {/* Added pt-16 for navbar space */}
      <Navbar />
      <Hero />
      <About />
      <Features />
      <SaasShowcase />
      <Download />
      <Footer />
      <CookieBanner />
      <Toaster />
    </main>
  );
};

export default Index;

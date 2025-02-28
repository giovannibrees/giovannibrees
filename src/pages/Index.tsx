
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";

const Index = () => {
  return (
    <main className="relative pt-16">
      <Navbar />
      <Hero />
      <Features />
      <Download />
      <Footer />
      <Toaster />
    </main>
  );
};

export default Index;

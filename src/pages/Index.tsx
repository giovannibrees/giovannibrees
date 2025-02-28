
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SignIn from "@/components/SignIn";

const Index = () => {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <SignIn />
      <Features />
      <Download />
      <Footer />
    </div>
  );
};

export default Index;

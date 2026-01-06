import { useEffect } from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import SaasShowcase from "@/components/SaasShowcase";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";
import CookieBanner from "@/components/CookieBanner";

const Index = () => {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Giovanni Brees",
      "url": "https://giovannibrees.com/",
      "jobTitle": "Founder at BoostYourCampaign",
      "description": "Giovanni Brees is a software launch expert and founder with over 15 years of experience in SaaS validation and crowdfunding.",
      "sameAs": [
        "https://www.youtube.com/watch?v=8dg1awui-g4",
        "https://www.youtube.com/watch?v=HKL81KVLWeE",
        "https://www.linkedin.com/in/giovannibrees/",
        "https://wikitia.com/wiki/Giovanni_Brees",
        "https://www.imdb.com/name/nm14952549/",
        "https://www.amazon.com/stores/Giovanni-Brees/author/B0BB71N3XJ",
        "https://www.instagram.com/theindependentnomad/"
      ],
      "subjectOf": [
        {
          "@type": "VideoObject",
          "name": "Giovanni Brees Interview: The Future of Software Launching",
          "description": "Expert interview with Giovanni Brees on SaaS MVP validation and digital product growth.",
          "thumbnailUrl": "https://img.youtube.com/vi/8dg1awui-g4/maxresdefault.jpg",
          "uploadDate": "2025-12-15",
          "contentUrl": "https://www.youtube.com/watch?v=8dg1awui-g4"
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return (
    <main className="relative w-full overflow-x-hidden pt-16"> {/* Added pt-16 for navbar space */}
      <Navbar />
      <Hero />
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

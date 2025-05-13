
import React, { useEffect } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

const Sitemap = () => {
  // Add meta tags dynamically when component mounts
  useEffect(() => {
    // Set page title
    document.title = "Sitemap | Giovanni Brees";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore all pages and resources available on Giovanni Brees' website - from product strategy and growth consulting to professional profiles and policies.");
    }
    
    // Update canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", "https://giovannibrees.com/sitemap");
    }
    
    // Cleanup function to reset meta tags when component unmounts
    return () => {
      document.title = "Giovanni Brees - Product Strategy & Growth Consulting";
      if (metaDescription) {
        metaDescription.setAttribute("content", "Hi, I'm Giovanni Brees. As a founder, product launch expert, and growth strategist, I've built and scaled multiple ventures, and help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth, sustained growth.");
      }
      if (canonicalLink) canonicalLink.setAttribute("href", "https://giovannibrees.com");
    };
  }, []);

  const pages = [
    { title: "Home", path: "/", description: "Learn about Giovanni Brees' product strategy and growth consulting services." },
    { title: "Sign In", path: "/signin", description: "Access your account and personalized consulting resources." },
    { title: "Find Me", path: "/find-me", description: "Connect with Giovanni Brees across social and professional networks." },
    { title: "Privacy Policy", path: "/privacy", description: "Review our privacy practices and how we protect your information." },
    { title: "Cookie Policy", path: "/cookies", description: "Learn about how we use cookies and similar technologies." },
    { title: "Sitemap", path: "/sitemap", description: "Navigate to all pages on the Giovanni Brees website." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-8 text-white/90">
          <div className="flex items-center mb-8">
            <FileText className="w-6 h-6 mr-3" />
            <h1 className="text-3xl font-bold text-white">Sitemap</h1>
          </div>
          
          <p className="mb-8">
            This sitemap provides links to all pages on the Giovanni Brees website to help you navigate 
            and find the information you're looking for.
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4 text-white">Main Pages</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {pages.map((page) => (
                  <Link 
                    key={page.path} 
                    to={page.path}
                    className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                  >
                    <h3 className="font-medium mb-2 text-white">{page.title}</h3>
                    <p className="text-sm text-white/70">{page.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Sitemap;

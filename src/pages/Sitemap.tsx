
import React, { useEffect } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { FileText, FileCode, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Sitemap = () => {
  // Add meta tags dynamically when component mounts
  useEffect(() => {
    // Set page title
    document.title = "Sitemap | Giovanni Brees - Turn Ideas Into Profit";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Browse all pages on Giovanni Brees' site — strategy, growth consulting, blog posts, and policies.");
    }
    
    // Update canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", "https://giovannibrees.com/sitemap");
    }
    
    // Cleanup function to reset meta tags when component unmounts
    return () => {
      document.title = "Giovanni Brees - Turn Ideas Into Profit";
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
  ];

  const blogPosts = [
    { title: "SaaS AI Launch Framework", path: "/saas-ai-launch-framework", description: "How I scaled Meet Oscar to $45k MRR in 60 days without writing a single line of code." },
    { title: "AI Becomes Useful When You Give It Context", path: "/blog/ai-becomes-useful-when-you-give-it-context", description: "Why context — not smarter models — unlocks AI, and the three connections every founder should make first." },
    { title: "I lost everything twice", path: "/blog/giovanni-brees-lost-everything-twice", description: "The entrepreneurial journey of Giovanni Brees through failures and successes." },
    { title: "Reddit Strategy: $32K/Month", path: "/blog/reddit-strategy-32k-month", description: "How we used Reddit to generate $32,605 per month with strategic marketing." },
    { title: "Why I Stopped Hiring Cheap", path: "/blog/why-i-stopped-hiring-cheap", description: "The hidden costs of budget talent and why investing in A-players changed everything." },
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
          
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8">
            <div className="flex items-center mb-2">
              <FileCode className="w-5 h-5 mr-2 text-amber-400" />
              <p className="font-medium text-amber-400">For Search Engines</p>
            </div>
            <p className="text-white/80 mb-3">
              If you're a search engine crawler looking for our XML sitemap, please use:
            </p>
            <code className="block bg-black/30 p-3 rounded text-amber-300 mb-3 overflow-x-auto">
              https://giovannibrees.com/sitemap.xml
            </code>
            <a 
              href="/sitemap.xml" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button variant="outline" size="sm" className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10 flex items-center gap-2">
                <span>View XML Sitemap</span>
                <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          </div>
          
          <p className="mb-8">
            This human-friendly sitemap provides links to all pages on the Giovanni Brees website to help you navigate 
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

            <div>
              <h2 className="text-xl font-semibold mb-4 text-white">Blog Posts</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {blogPosts.map((post) => (
                  <Link 
                    key={post.path} 
                    to={post.path}
                    className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                  >
                    <h3 className="font-medium mb-2 text-white">{post.title}</h3>
                    <p className="text-sm text-white/70">{post.description}</p>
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


import React, { useEffect } from "react";
import { 
  Twitter, 
  Instagram, 
  Github, 
  ExternalLink,
  Linkedin,
  Code
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FindMe = () => {
  // Add meta tags dynamically when component mounts
  useEffect(() => {
    // Set page title
    document.title = "Giovanni Brees | Connect on Social & Professional Networks";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Giovanni Brees - Connect with me across various professional and social networks including LinkedIn, Twitter, GitHub, Crunchbase, Instagram, and more.");
    }
    
    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    
    if (ogTitle) ogTitle.setAttribute("content", "Giovanni Brees | Connect on Social & Professional Networks");
    if (ogDescription) ogDescription.setAttribute("content", "Giovanni Brees - Connect with me across various professional and social networks including LinkedIn, Twitter, GitHub, Crunchbase, Instagram, and more.");
    if (ogUrl) ogUrl.setAttribute("content", "https://giovannibrees.com/find-me");
    
    // Update Twitter tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    
    if (twitterTitle) twitterTitle.setAttribute("content", "Giovanni Brees | Connect on Social & Professional Networks");
    if (twitterDescription) twitterDescription.setAttribute("content", "Giovanni Brees - Connect with me across various professional and social networks including LinkedIn, Twitter, GitHub, Crunchbase, Instagram, and more.");
    
    // Update canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", "https://giovannibrees.com/find-me");
    }
    
    // Cleanup function to reset meta tags when component unmounts
    return () => {
      document.title = "Giovanni Brees - Product Strategy & Growth Consulting";
      if (metaDescription) {
        metaDescription.setAttribute("content", "Hi, I'm Giovanni Brees. As a founder, product launch expert, and growth strategist, I've built and scaled multiple ventures, and help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth, sustained growth.");
      }
      if (ogTitle) ogTitle.setAttribute("content", "Giovanni Brees - Product Strategy & Growth Consulting");
      if (ogDescription) ogDescription.setAttribute("content", "Hi, I'm Giovanni Brees. As a founder, product launch expert, and growth strategist, I've built and scaled multiple ventures, and help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth, sustained growth.");
      if (ogUrl) ogUrl.setAttribute("content", "https://giovannibrees.com");
      if (twitterTitle) twitterTitle.setAttribute("content", "Giovanni Brees - Product Strategy & Growth Consulting");
      if (twitterDescription) twitterDescription.setAttribute("content", "Hi, I'm Giovanni Brees. As a founder, product launch expert, and growth strategist, I've built and scaled multiple ventures, and help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth, sustained growth.");
      if (canonicalLink) canonicalLink.setAttribute("href", "https://giovannibrees.com");
    };
  }, []);

  const socialLinks = [
    {
      name: "Behance",
      url: "https://www.behance.net/giovannibrees",
      icon: <ExternalLink className="w-5 h-5 mr-2" />,
    },
    {
      name: "Crunchbase",
      url: "https://www.crunchbase.com/person/giovanni-brees",
      icon: <ExternalLink className="w-5 h-5 mr-2" />,
    },
    {
      name: "Dribbble",
      url: "https://dribbble.com/giovannibrees/about",
      icon: <ExternalLink className="w-5 h-5 mr-2" />,
    },
    {
      name: "Twitter",
      url: "https://x.com/Giovanni_Brees",
      icon: <Twitter className="w-5 h-5 mr-2" />,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/theindependentnomad/",
      icon: <Instagram className="w-5 h-5 mr-2" />,
    },
    {
      name: "Stack Overflow",
      url: "https://stackoverflow.com/users/29873591/giovanni-brees",
      icon: <Code className="w-5 h-5 mr-2" />,
    },
    {
      name: "Wikitia",
      url: "https://wikitia.com/wiki/Giovanni_Brees",
      icon: <ExternalLink className="w-5 h-5 mr-2" />,
    },
    {
      name: "GitHub",
      url: "https://github.com/giovannibrees",
      icon: <Github className="w-5 h-5 mr-2" />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/giovannibrees",
      icon: <Linkedin className="w-5 h-5 mr-2" />,
    },
    {
      name: "Pinterest",
      url: "https://www.pinterest.com/giovanni_brees/",
      icon: <ExternalLink className="w-5 h-5 mr-2" />,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="max-w-md w-full space-y-8 p-8 rounded-lg glass-effect animate-fade-in">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-6">Find Me On</h1>
          <p className="text-muted mb-8">
            Connect with Giovanni Brees across various platforms
          </p>
        </div>
        
        <div className="space-y-4">
          {socialLinks.map((link) => (
            <a 
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button 
                variant="outline" 
                className="w-full flex items-center justify-center hover-lift"
              >
                {link.icon}
                {link.name}
              </Button>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FindMe;

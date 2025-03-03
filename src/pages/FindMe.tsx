
import React from "react";
import { 
  Twitter, 
  Instagram, 
  Github, 
  ExternalLink,
  Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FindMe = () => {
  const socialLinks = [
    {
      name: "Crunchbase",
      url: "https://www.crunchbase.com/person/giovanni-brees",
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

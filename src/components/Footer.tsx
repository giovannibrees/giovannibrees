
import { FileText, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy" className="text-white/60 hover:text-white transition-colors">Privacy</Link>
            <Link to="/cookies" className="text-white/60 hover:text-white transition-colors">Cookies</Link>
            <Link to="/sitemap" className="text-white/60 hover:text-white transition-colors flex items-center">
              <FileText className="w-4 h-4 mr-1" /> Sitemap
            </Link>
            <a 
              href="https://www.linkedin.com/in/giovannibrees/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Linkedin className="w-5 h-5" />
              </Button>
            </a>
          </div>
          
          <div className="pt-6 border-t border-white/10 w-full">
            <p className="text-center text-white/60">
              © 2026 Giovanni Brees. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

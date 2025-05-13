
import { Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-8">
            <Link to="/privacy" className="text-foreground/60 hover:text-foreground transition-colors">Privacy</Link>
            <Link to="/cookies" className="text-foreground/60 hover:text-foreground transition-colors">Cookies</Link>
            <a 
              href="https://www.linkedin.com/in/giovannibrees/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                <Linkedin className="w-5 h-5 text-foreground" />
              </Button>
            </a>
          </div>
          
          <div className="pt-6 border-t border-accent/10 w-full">
            <p className="text-center text-foreground/60">
              © 2025 Giovanni Brees. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

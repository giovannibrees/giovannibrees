import React, { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent layout shifts after page load
  useEffect(() => {
    if (navRef.current) {
      navRef.current.style.opacity = "1";
    }
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <nav 
      ref={navRef}
      className="bg-background/80 backdrop-blur-md border-b border-white/10 w-full fixed top-0 z-50 opacity-0 transition-opacity"
      style={{ transition: "opacity 0.1s" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-6">
            <Link to="/saas-ai-launch-framework" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              SaaS AI Framework
            </Link>
            <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Blog
            </Link>
            <Link to="/book-a-call" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Book a Call
            </Link>
            <Link to="/signin">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-medium">
                Sign in
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="sm:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-background border-t border-white/10">
          <div className="px-4 py-4 space-y-4">
            <Link 
              to="/saas-ai-launch-framework" 
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              SaaS AI Framework
            </Link>
            <Link 
              to="/blog" 
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              to="/book-a-call"
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Book a Call
            </Link>
            <Link to="/signin" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-medium">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

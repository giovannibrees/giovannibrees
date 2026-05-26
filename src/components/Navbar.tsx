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
      className="w-full fixed top-0 z-50 opacity-0 transition-opacity bg-gradient-to-b from-background/85 via-background/40 to-transparent backdrop-blur-sm"
      style={{ transition: "opacity 0.1s" }}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex justify-between h-[78px] items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-9">
            <div className="flex items-center gap-9 text-[15px] font-medium text-ink">
              <Link to="/saas-ai-launch-framework" className="transition-colors hover:text-highlight">
                SaaS AI Framework
              </Link>
              <Link to="/blog" className="transition-colors hover:text-highlight">
                Blog
              </Link>
            </div>
            <Link
              to="/signin"
              className="bg-highlight hover:bg-[#ffc54d] text-background px-[22px] py-[10px] rounded-full text-[14.5px] font-semibold tracking-[-0.005em] transition-all hover:-translate-y-px"
            >
              Sign in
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
        <div className="sm:hidden bg-background border-t border-hairline">
          <div className="px-4 py-4 space-y-4">
            <Link 
              to="/saas-ai-launch-framework" 
              className="block text-[15px] font-medium text-ink hover:text-highlight transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              SaaS AI Framework
            </Link>
            <Link 
              to="/blog" 
              className="block text-[15px] font-medium text-ink hover:text-highlight transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <Link to="/signin" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-highlight hover:bg-[#ffc54d] text-background font-semibold rounded-full">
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

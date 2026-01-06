
import React, { useEffect, useRef } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  // Prevent layout shifts after page load
  useEffect(() => {
    if (navRef.current) {
      navRef.current.style.opacity = "1";
    }
  }, []);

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
          <div className="flex items-center gap-6">
            <Link to="/expert-spotlight" className="hidden sm:inline-block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Expert Spotlight
            </Link>
            <Link to="/signin">
              <Button 
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-medium"
              >
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

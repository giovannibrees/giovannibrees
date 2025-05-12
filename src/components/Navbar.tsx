
import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-background/90 backdrop-blur-lg shadow-md" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/">
            <Logo />
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
            <Link to="/find-me" className="text-white/80 hover:text-white transition-colors">Connect</Link>
            <Link to="/privacy" className="text-white/80 hover:text-white transition-colors">Privacy</Link>
          </div>
          
          <div className="flex gap-4">
            <Link to="/find-me">
              <Button 
                variant="outline"
                className="border-white/20 hover:bg-white/10"
              >
                Connect
              </Button>
            </Link>
            <Link to="/signin">
              <Button 
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-medium"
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

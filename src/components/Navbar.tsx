import React from "react";
import Logo from "./Logo";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Logo />
          <div className="flex space-x-4">
            <a href="#" className="text-white/60 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Services
            </a>
            <a href="#" className="text-white/60 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              About
            </a>
            <a href="#" className="text-white/60 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

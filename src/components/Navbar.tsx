
import React from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex gap-4">
            <Link to="/find-me">
              <Button 
                variant="ghost"
                className="text-white hover:text-yellow-400"
              >
                Connect With Me
              </Button>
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

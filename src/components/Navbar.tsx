
import React from "react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-background/80 backdrop-blur-md border-b border-white/10 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 mr-auto">
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
          </div>
          <div className="flex gap-4">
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

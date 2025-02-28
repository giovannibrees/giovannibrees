
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <Link to="/" className="text-white font-bold text-xl">Home</Link>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/signin">
            <Button className="bg-[#F2FF44] text-black hover:bg-[#E2EF34]">
              Sign in
              <LogIn className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

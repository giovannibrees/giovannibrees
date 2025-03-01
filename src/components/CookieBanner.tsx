
import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { toast } from "./ui/use-toast";

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if the user has already accepted cookies
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");
    if (!cookiesAccepted) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setShowBanner(false);
    toast({
      title: "Cookies accepted",
      description: "Your preferences have been saved.",
      duration: 2000, // 2 seconds
    });
  };

  const declineCookies = () => {
    localStorage.setItem("cookiesAccepted", "false");
    setShowBanner(false);
    toast({
      title: "Cookies declined",
      description: "You can change your preferences anytime.",
      duration: 2000, // 2 seconds
    });
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-md border-t border-white/10 shadow-lg z-50 p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-300 flex-1">
          <p>
            We use cookies to enhance your browsing experience, serve personalized
            ads or content, and analyze our traffic. By clicking "Accept All", you
            consent to our use of cookies.{" "}
            <Link to="/cookies" className="text-yellow-500 hover:underline">
              Cookie Policy
            </Link>
          </p>
        </div>
        <div className="flex gap-3 whitespace-nowrap">
          <Button
            variant="outline"
            size="sm"
            onClick={declineCookies}
            className="text-xs"
          >
            Decline
          </Button>
          <Button
            className="bg-yellow-500 hover:bg-yellow-600 text-black text-xs"
            size="sm"
            onClick={acceptCookies}
          >
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;

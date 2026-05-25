import { useEffect } from "react";
import SignIn from "@/components/SignIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SignInPage = () => {
  useEffect(() => {
    document.title = "Sign In | Giovanni Brees";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Sign in to your Giovanni Brees account to access consulting resources and updates.');
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://giovannibrees.com/signin';
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Navbar />
      <div className="flex-grow flex items-center justify-center">
        <SignIn />
      </div>
      <Footer />
    </div>
  );
};

export default SignInPage;

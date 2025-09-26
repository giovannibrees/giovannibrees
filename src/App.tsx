
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SignInPage from "./pages/SignInPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import CookiePolicy from "@/pages/CookiePolicy";
import FindMe from "@/pages/FindMe";
import Sitemap from "@/pages/Sitemap";
import BlogPost from "@/pages/BlogPost";
import BlogPostReddit from "@/pages/BlogPostReddit";
import BlogPostRedditPlaybook from "@/pages/BlogPostRedditPlaybook";
import ScrollToTop from "@/components/ScrollToTop";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/find-me" element={<FindMe />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="/blog/giovanni-brees-lost-everything-twice" element={<BlogPost />} />
              <Route path="/blog/reddit-strategy-32k-month" element={<BlogPostReddit />} />
              <Route path="/blog/reddit-playbook-32k-month" element={<BlogPostRedditPlaybook />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

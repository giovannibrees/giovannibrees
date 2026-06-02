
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
import BlogIndex from "@/pages/BlogIndex";
import BlogPost from "@/pages/BlogPost";
import BlogPostReddit from "@/pages/BlogPostReddit";
import BlogPostHiring from "@/pages/BlogPostHiring";
import BlogPostContext from "@/pages/BlogPostContext";
import ExpertSpotlight from "@/pages/ExpertSpotlight";
import BookACall from "@/pages/BookACall";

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
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/giovanni-brees-lost-everything-twice" element={<BlogPost />} />
              <Route path="/blog/reddit-strategy-32k-month" element={<BlogPostReddit />} />
              <Route path="/blog/why-i-stopped-hiring-cheap" element={<BlogPostHiring />} />
              <Route path="/blog/ai-becomes-useful-when-you-give-it-context" element={<BlogPostContext />} />
              <Route path="/saas-ai-launch-framework" element={<ExpertSpotlight />} />
              <Route path="/book-a-call" element={<BookACall />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

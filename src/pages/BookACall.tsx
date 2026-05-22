import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BookACall = () => {
  useEffect(() => {
    const baseUrl = "https://giovannibrees.com/book-a-call";
    document.title = "Book a Call with Giovanni Brees";

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Book a call with Giovanni Brees to talk product strategy, AI systems, and building businesses that run without you."
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = baseUrl;
  }, []);

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden pt-16 bg-background">
      <Navbar />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <header className="text-center space-y-6 mb-12">
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Book a Call
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
            Product strategy, AI systems, or just a conversation about what's possible — let's talk.
          </p>
        </header>

        <div className="glass-effect border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-xl">
          {/* Tavus embed placeholder — replace this block with the Tavus embed snippet */}
          <div
            id="tavus-embed"
            className="w-full aspect-video flex items-center justify-center rounded-xl bg-white/5 border border-dashed border-white/15 text-white/50 text-sm"
          >
            Tavus embed will load here
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default BookACall;
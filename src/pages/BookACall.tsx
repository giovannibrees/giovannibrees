import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Video } from "lucide-react";
import { toast } from "sonner";
import assistantBg from "@/assets/giovanni-ai-assistant.png";

const BookACall = () => {
  const [conversationUrl, setConversationUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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

  const startConversation = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-tavus-conversation");

      // Edge function may return Tavus error in data body even when HTTP status is 4xx
      if (data?.error || data?.details?.message) {
        const msg = data?.details?.message || data?.error || "";
        if (msg.toLowerCase().includes("credits")) {
          throw new Error("Out of Tavus credits. Please top up at tavus.io/billing.");
        }
        throw new Error(msg);
      }

      if (error) throw error;
      if (!data?.conversation_url) throw new Error("No conversation URL returned");
      setConversationUrl(data.conversation_url);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Could not start the call. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden pt-16 bg-background">
      <Navbar />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <header className="text-center space-y-6 mb-12">
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Book a Call
          </h1>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
            KentoHQ, AI systems, or just a conversation about what's possible - let's talk.
          </p>
        </header>

        <div className="glass-effect border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-xl">
          {conversationUrl ? (
            <iframe
              src={conversationUrl}
              allow="camera; microphone; autoplay; fullscreen; display-capture"
              className="w-full aspect-video rounded-xl border border-white/10"
              title="Conversation with Giovanni"
            />
          ) : (
            <div className="relative w-full aspect-video flex flex-col md:flex-row rounded-xl border border-white/10 overflow-hidden">
              {/* Left side — original card with background image */}
              <div
                className="relative md:w-1/2 w-full h-1/2 md:h-full flex items-center justify-center p-6 bg-cover bg-center"
                style={{ backgroundImage: `url(${assistantBg})` }}
              >
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative flex flex-col items-center justify-center gap-4 text-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <Video className="w-6 h-6 text-white/80" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h2 className="font-playfair text-2xl text-white">Talk to Giovanni's Assistant now</h2>
                    <p className="text-sm text-white/80">
                      Start a live AI-powered conversation. Make sure your camera and microphone are enabled.
                    </p>
                  </div>
                  <Button
                    size="lg"
                    onClick={startConversation}
                    disabled={loading}
                    className="bg-white text-black hover:bg-white/90"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Connecting...
                      </>
                    ) : (
                      "Book a call with my AI assistant"
                    )}
                  </Button>
                </div>
              </div>
              {/* Right side — large OR CALL */}
              <div className="md:w-1/2 w-full h-1/2 md:h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-black/40 backdrop-blur-sm">
                <p className="font-playfair text-white/70 text-xl sm:text-2xl tracking-wide">OR CALL:</p>
                <a
                  href="tel:+12012525024"
                  className="font-playfair text-white text-3xl sm:text-4xl md:text-5xl font-bold hover:text-white/80 transition-colors"
                >
                  +1 (201) 252 5024
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default BookACall;
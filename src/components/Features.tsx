import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, TrendingUp } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const Features = () => {
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submitWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from('form_submissions').insert({
      name: waitlistName,
      email: waitlistEmail,
      source_page: 'kentohq-waitlist',
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Something went wrong", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "You're on the list", description: "We'll be in touch with early access details." });
    setWaitlistName("");
    setWaitlistEmail("");
    setShowWaitlist(false);
  };

  const features = [
    {
      icon: <Search className="w-10 h-10" />,
      title: "CiteEngine",
      description: "AI citation monitoring for B2B companies. Helping brands get found by ChatGPT and Perplexity - not just Google. Fully agent-operated."
    },
    {
      icon: <Package className="w-10 h-10" />,
      title: "ClawRize",
      description: "AI automation for small businesses. Outreach, follow-up, and operations - running autonomously from day one."
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "KentoHQ",
      description: "Secure, managed AI agent infrastructure deployed directly into your business. Private development. Early access open."
    }
  ];

  return (
    <section id="building" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Centered Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What I'm building now.
          </h2>
        </div>
        
        {/* Three Column Layout */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 hover-lift glass-effect group transition-all duration-300 border-white/10 hover:border-highlight/30"
            >
              {/* Prominent Icon with Gold Accent */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-highlight/30 to-highlight/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-highlight/20 to-highlight/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-highlight/20">
                  <div className="text-highlight">
                    {feature.icon}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-highlight transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
                {feature.title === "KentoHQ" && (
                  <div className="pt-4">
                    {!showWaitlist ? (
                      <Button
                        onClick={() => setShowWaitlist(true)}
                        className="bg-highlight hover:bg-highlight/90 text-black font-semibold"
                      >
                        Join the waitlist
                      </Button>
                    ) : (
                      <form onSubmit={submitWaitlist} className="space-y-3">
                        <Input
                          placeholder="Your name"
                          value={waitlistName}
                          onChange={(e) => setWaitlistName(e.target.value)}
                          required
                          className="bg-white/5 border-white/10 text-white"
                        />
                        <Input
                          type="email"
                          placeholder="Your email"
                          value={waitlistEmail}
                          onChange={(e) => setWaitlistEmail(e.target.value)}
                          required
                          className="bg-white/5 border-white/10 text-white"
                        />
                        <Button
                          type="submit"
                          disabled={submitting}
                          className="w-full bg-highlight hover:bg-highlight/90 text-black font-semibold"
                        >
                          {submitting ? "Joining..." : "Join the waitlist"}
                        </Button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

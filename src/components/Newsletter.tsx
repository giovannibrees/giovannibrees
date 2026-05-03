import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from('form_submissions').insert({
      name: 'Newsletter subscriber',
      email,
      source_page: 'newsletter-zerop',
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Something went wrong", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Subscribed", description: "Check your inbox for the next issue." });
    setEmail("");
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-highlight/60 via-white/10 to-accent/40 shadow-[0_20px_80px_-20px_hsl(var(--highlight)/0.35)]">
          {/* Glow */}
          <div className="absolute -inset-12 bg-highlight/10 blur-3xl rounded-full pointer-events-none -z-10"></div>
          <div className="rounded-3xl bg-background/95 backdrop-blur-xl px-6 sm:px-12 py-12 sm:py-14 text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-highlight/40 bg-highlight/10 text-highlight text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-highlight animate-pulse"></span>
              Free newsletter
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              The Zero-Employee Playbook
            </h2>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
              The latest on AI, AI agents, automation, and what's actually working in building companies without staff. No theory. No recycled content. Written by someone doing it.
            </p>
            <form
              onSubmit={onSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto pt-2"
            >
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white h-12"
              />
              <Button
                type="submit"
                disabled={submitting}
                className="h-12 px-6 bg-highlight hover:bg-highlight/90 text-black font-semibold"
              >
                {submitting ? "Subscribing..." : "Subscribe free"}
              </Button>
            </form>
            <p className="text-xs text-white/40 pt-1">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
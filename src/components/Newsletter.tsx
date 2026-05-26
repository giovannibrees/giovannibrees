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
    <section className="py-24 sm:py-32 bg-background border-t border-hairline">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="bg-surface-soft border border-hairline rounded-3xl p-10 sm:p-16 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-center">
          <div>
            <div className="text-[14px] font-semibold tracking-[0.02em] uppercase text-highlight mb-3">
              Free newsletter
            </div>
            <h2 className="font-sans text-[36px] sm:text-[44px] lg:text-[56px] font-bold text-ink leading-none tracking-[-0.035em] mb-5">
              The Zero-Employee Playbook
            </h2>
            <p className="text-[17px] leading-[1.65] text-ink-soft max-w-[460px] m-0">
              The latest on AI, AI agents, automation, and what's actually working in building companies without staff. No theory. No recycled content. Written by someone doing it.
            </p>
          </div>
          <div>
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-1.5 bg-background border border-hairline-strong focus-within:border-highlight rounded-full p-1.5 transition-colors"
            >
              <input
                type="email"
                placeholder="you@example.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-transparent border-0 outline-none px-4 py-3 text-[15px] text-ink placeholder:text-ink-mute"
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-ink hover:bg-white text-background px-5 py-3 rounded-full text-[14.5px] font-semibold transition-colors disabled:opacity-60"
              >
                {submitting ? "..." : "Subscribe free"}
              </button>
            </form>
            <p className="text-[13px] text-ink-mute mt-4 ml-1">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
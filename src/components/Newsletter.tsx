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
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-3xl mx-auto px-4 relative z-10 text-center space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          The Zero-Employee Playbook
        </h2>
        <p className="text-xl text-white/70 leading-relaxed">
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
      </div>
    </section>
  );
};

export default Newsletter;
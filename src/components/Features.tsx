import {
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "CiteEngine",
      description:
        "AI citation monitoring for B2B companies. Helping brands get found by ChatGPT and Perplexity - not just Google. Fully agent-operated.",
      cta: "Visit",
      href: "https://citeengine.com",
    },
    {
      title: "ClawRize",
      description:
        "AI automation for small businesses. Outreach, follow-up, and operations - running autonomously from day one.",
      cta: "Visit",
      href: "https://clawrize.com",
    },
    {
      title: "KentoHQ",
      description:
        "Secure, managed AI agent infrastructure deployed directly into your business. Private development. Early access open.",
      cta: "Visit",
      href: "https://kentohq.com",
    },
  ];

  return (
    <section id="building" className="py-24 sm:py-32 bg-background border-t border-hairline">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="text-[14px] font-semibold tracking-[0.02em] uppercase text-highlight mb-8">
          What I'm building now
        </div>
        <div className="mb-16">
          <h2 className="font-sans text-[44px] sm:text-[56px] lg:text-[72px] font-bold text-ink leading-[0.98] tracking-[-0.04em] text-balance m-0">
            Three companies. Zero employees.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hairline border-y border-hairline">
          {features.map((feature) => (
            <a
              key={feature.title}
              href={feature.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background hover:bg-surface-soft transition-colors p-9 flex flex-col gap-5 min-h-[320px] group"
            >
              <h3 className="font-sans text-[32px] font-bold text-ink tracking-[-0.025em] leading-none m-0">
                {feature.title}
              </h3>
              <p className="text-[16px] leading-[1.6] text-ink-soft m-0 flex-1">
                {feature.description}
              </p>
              <div className="pt-4 border-t border-hairline">
                <span className="inline-flex items-center gap-2 text-highlight group-hover:text-[#ffc54d] text-[15px] font-semibold transition-colors">
                  <span>{feature.cta}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

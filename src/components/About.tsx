const About = () => {
  return (
    <section id="about" className="w-full bg-background border-t border-hairline py-24 sm:py-32">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="text-[14px] font-semibold tracking-[0.02em] uppercase text-highlight mb-8">
          About
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20 items-start">
          <h2 className="font-sans text-[40px] sm:text-[48px] lg:text-[64px] font-bold text-ink leading-[0.98] tracking-[-0.04em] text-balance m-0">
            A serial founder building one of the most{" "}
            <em className="font-serif italic font-medium">unconventional</em> business portfolios.
          </h2>
          <div className="space-y-5">
            <p className="text-[20px] sm:text-[21px] leading-[1.65] text-ink max-w-[640px]">
              I'm Giovanni Brees - Serial founder and product strategist, and the person building one of the most unconventional business portfolios.
            </p>
            <p className="text-[18px] sm:text-[19px] leading-[1.65] text-ink-soft max-w-[640px]">
              Two decades of product launches &amp; validations, running agencies, and helping founders raise half a billion dollars gave me one clear insight: the bottleneck is always the same. People. Time. Overhead. So I rebuilt everything.
            </p>
            <p className="text-[18px] sm:text-[19px] leading-[1.65] text-ink-soft max-w-[640px]">
              Today I run <strong className="text-ink font-semibold">CiteEngine</strong> and <strong className="text-ink font-semibold">ClawRize</strong> with no full-time employees - only AI agents that handle outreach, content, pipelines, and operations autonomously. Every day. Whether I'm in the room or not. Now I'm building <strong className="text-ink font-semibold">KentoHQ</strong> - the infrastructure that lets other businesses do the same.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

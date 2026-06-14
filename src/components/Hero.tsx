import heroImage from "@/assets/giovanni-final.png";
import giovanniMobile from "@/assets/giovanni-dark-bg.png";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToBuilding = () => {
    const section = document.getElementById('building');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-8 md:pt-24 md:pb-8 bg-[#1c2028] md:bg-background relative overflow-hidden">
      {/* Hero background with Giovanni on the right - desktop only */}
      <div 
        className="hidden md:block absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: '75% 120px' }}
      ></div>

      {/* Soft ambient glow + gradient overlay for text readability on left */}
      <div className="hidden md:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(45% 60% at 75% 55%, rgba(245,180,23,0.06), transparent 65%), radial-gradient(60% 70% at 78% 80%, rgba(255,255,255,0.025), transparent 70%)',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent"></div>

      <div className="container max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
        <article className="space-y-7 md:space-y-8 px-2 md:pl-[3vw]">
          {/* Eyebrow */}
          <p className="hidden md:block text-[15px] font-semibold text-highlight tracking-[-0.005em] animate-fade-in">
            Founder and product strategist
          </p>

          <header>
            <h1
              className="font-sans text-[44px] sm:text-[56px] md:text-[64px] lg:text-[80px] font-extrabold text-ink leading-[1.02] tracking-[-0.035em] text-balance animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              I build businesses that run themselves.
            </h1>
            
            {/* Mobile-only centered image */}
            <div className="flex justify-center md:hidden animate-fade-in mt-6" style={{ animationDelay: '0.15s' }}>
              <img 
                src={giovanniMobile} 
                alt="Giovanni Brees"
                fetchPriority="high"
                decoding="async"
                className="w-64 h-auto"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 70% 80% at 50% 65%, #000 55%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 70% 80% at 50% 65%, #000 55%, transparent 100%)',
                }}
              />
            </div>
          </header>

          {/* Subheadline */}
          <p className="text-[18px] sm:text-[18.5px] leading-[1.6] text-ink-soft max-w-[540px] animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <b className="text-ink font-semibold whitespace-nowrap">$500M+</b> raised in crowdfunding and product launches. <b className="text-ink font-semibold whitespace-nowrap">$1B+</b> across e-commerce and SaaS. Today I run multiple companies with zero full-time staff - using AI agent systems that execute while I focus on what matters.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5 pt-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={scrollToBuilding}
              className="group inline-flex items-center gap-2 hover:gap-3 transition-all bg-ink text-background hover:bg-white px-6 py-[13px] rounded-full text-[15.5px] font-semibold tracking-[-0.005em]"
            >
              <span>See what I'm building</span>
              <span aria-hidden>→</span>
            </button>
            <button 
              onClick={scrollToAbout}
              className="text-ink hover:text-highlight border-b border-ink hover:border-highlight pb-[2px] text-[15.5px] font-semibold tracking-[-0.005em] transition-colors whitespace-nowrap"
            >
              Read my story
            </button>
          </div>
        </article>
        {/* Empty column - image is in background */}
        <aside className="hidden md:block"></aside>
      </div>
    </section>
  );
};

export default Hero;

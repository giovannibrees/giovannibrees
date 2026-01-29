import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";
import heroImage from "@/assets/giovanni-final.png";
import giovanniMobile from "@/assets/giovanni-dark-bg.png";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-[#1a1d24] md:bg-background relative overflow-hidden">
      {/* Hero background with Giovanni on the right - desktop only */}
      <div 
        className="hidden md:block absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: '75% top' }}
      ></div>
      
      {/* Gradient overlay for text readability on left */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>

      <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
        <article className="space-y-5 md:space-y-6 px-2">
          {/* Eyebrow */}
          <p className="text-sm sm:text-base text-highlight font-medium animate-fade-in">
            Founder and product strategist
          </p>

          <header>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              High-signal validation that finds paying customers fast.
            </h1>
            
            {/* Mobile-only centered image */}
            <div className="flex justify-center md:hidden animate-fade-in mt-6" style={{ animationDelay: '0.15s' }}>
              <img 
                src={giovanniMobile} 
                alt="Giovanni Brees"
                className="w-56 h-auto"
              />
            </div>
          </header>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/90 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            I build validation and growth systems that prevent "polite feedback" from wasting months of build time.
          </p>

          {/* Proof line */}
          <p className="text-sm text-white/60 animate-fade-in" style={{ animationDelay: '0.25s' }}>
            20+ years in launches and product strategy, $500M+ raised in crowdfunding & product launches, and $1B+ across e-commerce and SaaS.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <ContactFormDialog
              trigger={
                <Button className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg bg-white text-black hover:bg-white/90 flex items-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span>Talk validation and growth</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              }
            />
            <button 
              onClick={scrollToAbout}
              className="text-white/80 hover:text-white underline underline-offset-4 text-base sm:text-lg transition-colors whitespace-nowrap"
            >
              Read my bio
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

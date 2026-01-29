import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";
import heroImage from "@/assets/giovanni-final.png";
import giovanniMobile from "@/assets/giovanni-mobile.png";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[80vh] w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-background relative overflow-hidden">
      {/* Hero background with Giovanni on the right */}
      <div 
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: 'right top' }}
      ></div>
      
      {/* Gradient overlay for text readability on left */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>

      <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
        <article className="space-y-6 md:space-y-8 px-2">
          {/* Identity Block */}
          <div className="animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Giovanni Brees</h2>
            <p className="text-base sm:text-lg text-highlight font-medium mt-1">Founder & product strategist (SaaS)</p>
            <p className="text-sm sm:text-base text-white/70 mt-1">20+ years building validation + growth systems for founders and teams</p>
          </div>

          <header>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              High-signal validation and growth systems for SaaS founders.
            </h1>
            
            {/* Mobile-only centered image */}
            <div className="flex justify-center md:hidden animate-fade-in mt-6" style={{ animationDelay: '0.15s' }}>
              <img 
                src={giovanniMobile} 
                alt="Giovanni Brees"
                className="w-64 h-auto"
              />
            </div>
          </header>

          <p className="text-base sm:text-lg text-white/80 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Hi, I'm Giovanni Brees. I'm a multi-time founder, product strategist, and growth partner. Over the past 20+ years, I've helped teams bring thousands of products to market and supported launches that collectively generated over $500M in market value. My focus today is SaaS. After launching and scaling my first SaaS, I'm building my second venture and helping founders avoid the most expensive mistake: building based on polite feedback instead of paying-customer signals.
          </p>

          {/* Proof line */}
          <p className="text-sm text-white/60 animate-fade-in" style={{ animationDelay: '0.25s' }}>
            Working globally with founders, operators, and investors.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <ContactFormDialog
              trigger={
                <Button className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg bg-white text-black hover:bg-white/90 flex items-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span>Talk validation & growth</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              }
            />
            <button 
              onClick={scrollToAbout}
              className="text-white/80 hover:text-white underline underline-offset-4 text-base sm:text-lg transition-colors"
            >
              Read my bio
            </button>
          </div>
          
          {/* Dedicated Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-8 sm:pt-10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-highlight/20 to-highlight/10 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative glass-effect rounded-xl p-6 text-center hover-lift border-highlight/20 hover:border-highlight/40 transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-highlight mb-2">20+</div>
                <div className="text-sm sm:text-base text-white/80 font-medium">Years Experience</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-highlight/20 to-highlight/10 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative glass-effect rounded-xl p-6 text-center hover-lift border-highlight/20 hover:border-highlight/40 transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-highlight mb-2">$500M+</div>
                <div className="text-sm sm:text-base text-white/80 font-medium">Raised via Crowdfunding</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-highlight/20 to-highlight/10 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative glass-effect rounded-xl p-6 text-center hover-lift border-highlight/20 hover:border-highlight/40 transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-highlight mb-2">$1B+</div>
                <div className="text-sm sm:text-base text-white/80 font-medium">eCommerce Sales Generated</div>
              </div>
            </div>
          </div>
        </article>
        {/* Empty column - image is in background */}
        <aside className="hidden md:block"></aside>
      </div>
    </section>
  );
};

export default Hero;

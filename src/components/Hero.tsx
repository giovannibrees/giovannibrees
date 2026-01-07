import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";
import heroImage from "@/assets/giovanni-final.png";
import giovanniMobile from "@/assets/giovanni-mobile.png";

const Hero = () => {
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
          <header>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight animate-fade-in">
              The $1B+ Founder's Product Blueprint.
            </h1>
            <p className="text-lg sm:text-xl text-accent/80 mt-2 font-medium animate-fade-in" style={{ animationDelay: '0.15s' }}>
              20+ Years of Founder-Led Product & Growth Strategy.
            </p>
          </header>
          <p className="text-base sm:text-lg text-white/80 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            You have a brilliant idea, but the gap between 'ideal' and 'profitable' can feel overwhelming, or even impossible. I know that frustration. For over two decades, I've spent my career not just launching, but scaling multiple ventures to market dominance. Now, I leverage 20+ years of founder experience, market-tested frameworks, and data-driven product strategy to finally close that gap. My clients don't just launch, they see their brands skyrocket and achieve sustainable, explosive growth.
          </p>
          
          {/* Mobile-only centered image - blends with dark background */}
          <div className="flex justify-center md:hidden animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <img 
              src={giovanniMobile} 
              alt="Giovanni Brees"
              className="w-48 h-auto"
              style={{ 
                mixBlendMode: 'lighten',
                filter: 'contrast(1.1) brightness(0.95)'
              }}
            />
          </div>
          
          <div className="flex items-center">
            <ContactFormDialog
              trigger={
                <Button className="px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg bg-white text-black hover:bg-white/90 flex items-center gap-2 hover:scale-105 transition-all duration-300 animate-fade-in shadow-lg hover:shadow-xl" style={{ animationDelay: '0.4s' }}>
                  <span>Let's Work Together</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              }
            />
          </div>
          
          {/* Dedicated Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-8 sm:pt-10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-highlight/20 to-highlight/10 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative glass-effect rounded-xl p-6 text-center hover-lift border-highlight/20 hover:border-highlight/40 transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-highlight mb-2">$1B+</div>
                <div className="text-sm sm:text-base text-white/80 font-medium">eCommerce Sales Generated</div>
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
                <div className="text-3xl sm:text-4xl font-bold text-highlight mb-2">23+</div>
                <div className="text-sm sm:text-base text-white/80 font-medium">Years Experience</div>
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

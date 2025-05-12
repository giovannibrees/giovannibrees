
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";

const Hero = () => {
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 bg-background relative overflow-hidden">
      {/* Enhanced gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <article className="space-y-8">
          <header>
            <div className="mb-4 inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium">
              <span className="mr-1">⭐️</span> Trusted by Fortune 500 companies & fast-growing startups
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight animate-fade-in">
              Turn <span className="text-yellow-400">Ideas</span> Into <span className="text-yellow-400">Profit</span>
            </h1>
            <p className="text-xl text-accent/80 mt-4 font-medium animate-fade-in" style={{ animationDelay: '0.15s' }}>
              Launch, scale, and dominate your market with proven systems
            </p>
          </header>
          <p className="text-lg text-white/80 max-w-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Hi, I'm Giovanni Brees. As a founder, product launch expert, and growth strategist, I've built and scaled multiple ventures, and help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth, sustained growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <ContactFormDialog
              trigger={
                <Button className="px-8 py-6 text-lg bg-yellow-500 text-black hover:bg-yellow-400 flex items-center gap-2 hover:scale-105 transition-all duration-300 animate-fade-in shadow-lg hover:shadow-xl" style={{ animationDelay: '0.4s' }}>
                  <span>Let's Work Together</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              }
            />
            <Button variant="outline" className="px-8 py-6 text-lg border-white/20 text-white hover:bg-white/10 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              Watch Case Study
            </Button>
          </div>
          <footer className="grid grid-cols-1 gap-8 pt-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 animate-fade-in hover-lift" style={{ animationDelay: '0.6s' }}>
                <span className="text-2xl">🚀</span>
                <div className="text-xl font-bold text-white">$1B+ in eCommerce Sales Generated for Clients</div>
              </div>
              <div className="flex items-center gap-3 animate-fade-in hover-lift" style={{ animationDelay: '0.7s' }}>
                <span className="text-2xl">💰</span>
                <div className="text-xl font-bold text-white">$500M+ Raised via Crowdfunding</div>
              </div>
              <div className="flex items-center gap-3 animate-fade-in hover-lift" style={{ animationDelay: '0.8s' }}>
                <span className="text-2xl">⏱️</span>
                <div className="text-xl font-bold text-white">23+ Years Experience</div>
              </div>
            </div>
          </footer>
        </article>
        <aside className="relative animate-fade-in flex justify-center items-center" style={{ animationDelay: '0.5s' }}>
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500 w-3/4 md:w-2/3 lg:w-3/5 xl:w-1/2 max-w-md mx-auto group">
            {/* Animated pulse overlay on hover */}
            <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
            
            {/* Animated border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/50 to-white/30 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-500 animate-pulse"></div>
            
            <img 
              src="/lovable-uploads/24e117d1-d69a-4745-b616-8c0f9d844a3e.png"
              alt="Giovanni Brees demonstrating product strategy with a space shuttle model against blue bokeh background"
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-60"></div>
          </div>
          {/* Enhanced glow effects */}
          <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -top-4 -left-4 w-48 h-48 bg-accent/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </aside>
      </div>

      {/* Scroll indicator - visual cue */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer z-20" onClick={scrollToFeatures}>
        <p className="text-white/70 font-medium text-sm">Scroll to explore</p>
        <ChevronDown className="h-6 w-6 text-white/70" />
      </div>
    </section>
  );
};

export default Hero;

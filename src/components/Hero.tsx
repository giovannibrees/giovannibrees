
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Turning Ideas Into Successful Businesses
          </h1>
          <p className="text-lg text-white/80 max-w-xl">
            As a founder, product launch expert, and growth strategist, I help entrepreneurs and businesses bring ideas to market, scale their brands, and drive explosive growth.
          </p>
          <Button className="px-8 py-6 text-lg bg-white text-black hover:bg-white/90 flex items-center gap-2">
            <span>Let's Work Together</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
          <div className="grid grid-cols-3 gap-8 pt-8">
            <div>
              <div className="text-3xl font-bold text-white">$1B+</div>
              <div className="text-white/60">eCommerce Sales</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">$500M+</div>
              <div className="text-white/60">Raised in Crowdfunding</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">23+</div>
              <div className="text-white/60">Years Experience</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="/lovable-uploads/7c7f1f79-e483-4138-844d-58abb90cb34f.png"
              alt="Giovanni Brees"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import saasCover from "@/assets/saas-cover.png";

const SaasShowcase = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-background"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code
            </h2>
            
            {/* Quote Box */}
            <div className="relative pl-6 border-l-4 border-highlight">
              <p className="text-lg text-white/80 italic leading-relaxed">
                "I sat down with SaaS Mastery to discuss why 90% of SaaS startups are still 'vibe-coding' their way to failure. Here is the framework we used to change that."
              </p>
              <p className="mt-4 text-highlight font-semibold">— Giovanni</p>
            </div>
            
            {/* CTA Button */}
            <div>
              <a 
                href="https://giovannibrees.com/saas-ai-launch-framework" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg" 
                  className="bg-highlight hover:bg-highlight/90 text-black font-semibold px-8 py-6 text-lg rounded-full group"
                >
                  Read the Breakdown
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
          
          {/* Right Content - YouTube Video with Cover */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-highlight/20 to-transparent rounded-2xl blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="aspect-video relative">
                {!isPlaying && (
                  <div 
                    className="absolute inset-0 z-10 cursor-pointer group"
                    onClick={() => setIsPlaying(true)}
                  >
                    <img 
                      src={saasCover} 
                      alt="SaaS AI Mastery - $45k MRR in 2 Months"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-highlight flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <Play className="w-8 h-8 text-black fill-black ml-1" />
                      </div>
                    </div>
                  </div>
                )}
                <iframe
                  src={isPlaying ? "https://www.youtube.com/embed/8dg1awui-g4?autoplay=1" : "https://www.youtube.com/embed/8dg1awui-g4"}
                  title="Giovanni Brees - SaaS AI Mastery Interview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaasShowcase;

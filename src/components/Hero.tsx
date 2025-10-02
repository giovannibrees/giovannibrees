
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";

const Hero = () => {
  return (
    <section className="min-h-[80vh] w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-background relative overflow-hidden font-sans">
      {/* Gradient background with subtle glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-gradient-start/[0.35] via-background to-gradient-end/[0.35]"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-end/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
        <article className="space-y-6 md:space-y-8 px-2">
          <header>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-text-primary leading-[1.1] tracking-tight animate-fade-in">
              The $1B+ Founder's Product Blueprint.
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary mt-4 font-bold animate-fade-in" style={{ animationDelay: '0.15s' }}>
              20+ Years of Founder-Led Product & Growth Strategy.
            </p>
          </header>
          <p className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            You have a brilliant idea, but the gap between 'ideal' and 'profitable' can feel overwhelming, or even impossible. I know that frustration. For over two decades, I've spent my career not just launching, but scaling multiple ventures to market dominance. Now, I leverage 20+ years of founder experience, market-tested frameworks, and data-driven product strategy to finally close that gap. My clients don't just launch, they see their brands skyrocket and achieve sustainable, explosive growth.
          </p>
          <div className="flex flex-col gap-3 items-start">
            <ContactFormDialog
              trigger={
                <Button className="px-8 py-6 text-base sm:text-lg font-medium bg-primary text-background hover:bg-primary-hover active:bg-primary-pressed flex items-center gap-2 hover:scale-105 transition-all duration-300 animate-fade-in shadow-lg hover:shadow-xl" style={{ animationDelay: '0.4s' }}>
                  <span>Let's Work Together</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              }
            />
            <p className="text-sm font-serif font-semibold text-accent-warm animate-fade-in" style={{ animationDelay: '0.5s' }}>
              "Every insight is hard-won from real campaigns."
            </p>
          </div>
          
          {/* Dedicated Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-8 sm:pt-10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div 
              className="group bg-[#0F141B] border border-[#243141] rounded-[20px] py-7 px-7 text-center transition-all duration-300 min-h-[44px] hover:border-[#2A3A4A]"
              style={{
                boxShadow: '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633',
              }}
              onMouseDown={(e) => e.currentTarget.style.boxShadow = '0 6px 18px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
              onMouseUp={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
            >
              <div className="text-4xl sm:text-5xl font-black text-[#22D3EE] mb-3 tabular-nums" style={{ letterSpacing: '-0.025em', textShadow: '0 2px 8px rgba(9, 151, 175, 0.25)' }}>$1B+</div>
              <div className="text-sm font-medium text-[#C9D4E1] mb-1.5">eCommerce Sales</div>
              <div className="text-sm font-normal text-[#93A0B2]">Generated</div>
            </div>
            
            <div 
              className="group bg-[#0F141B] border border-[#243141] rounded-[20px] py-7 px-7 text-center transition-all duration-300 min-h-[44px] hover:border-[#2A3A4A]"
              style={{
                boxShadow: '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633',
              }}
              onMouseDown={(e) => e.currentTarget.style.boxShadow = '0 6px 18px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
              onMouseUp={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
            >
              <div className="text-4xl sm:text-5xl font-black text-[#22D3EE] mb-3 tabular-nums" style={{ letterSpacing: '-0.025em', textShadow: '0 2px 8px rgba(9, 151, 175, 0.25)' }}>$500M+</div>
              <div className="text-sm font-medium text-[#C9D4E1] mb-1.5">Raised via</div>
              <div className="text-sm font-normal text-[#93A0B2]">Crowdfunding</div>
            </div>
            
            <div 
              className="group bg-[#0F141B] border border-[#243141] rounded-[20px] py-7 px-7 text-center transition-all duration-300 min-h-[44px] hover:border-[#2A3A4A]"
              style={{
                boxShadow: '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633',
              }}
              onMouseDown={(e) => e.currentTarget.style.boxShadow = '0 6px 18px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
              onMouseUp={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 12px 36px rgba(2, 12, 20, 0.5), inset 0 1px 0 #1B2633'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 30px rgba(2, 12, 20, 0.45), inset 0 1px 0 #1B2633'}
            >
              <div className="text-4xl sm:text-5xl font-black text-[#22D3EE] mb-3 tabular-nums" style={{ letterSpacing: '-0.025em', textShadow: '0 2px 8px rgba(9, 151, 175, 0.25)' }}>23+</div>
              <div className="text-sm font-medium text-[#C9D4E1] mb-1.5">Years</div>
              <div className="text-sm font-normal text-[#93A0B2]">Experience</div>
            </div>
          </div>
        </article>
        <aside className="relative animate-fade-in flex justify-center items-center mt-8 md:mt-0" style={{ animationDelay: '0.5s' }}>
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500 w-full max-w-md mx-auto group max-h-[350px]">
            {/* Animated pulse overlay on hover */}
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
            
            {/* Animated border with gradient */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-gradient-start/50 to-gradient-end/50 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-500 animate-pulse"></div>
            
            <img 
              src="/lovable-uploads/24e117d1-d69a-4745-b616-8c0f9d844a3e.png"
              alt="Giovanni Brees demonstrating product strategy with a space shuttle model against blue bokeh background"
              className="w-full object-cover transform group-hover:scale-105 transition-transform duration-700 max-h-[350px]"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-60"></div>
          </div>
          {/* Enhanced glow effects */}
          <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -top-4 -left-4 w-48 h-48 bg-gradient-start/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;

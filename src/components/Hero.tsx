
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";

const Hero = () => {
  return (
    <section className="min-h-[90vh] w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-background relative overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(45_93%_47%/0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(45_93%_47%/0.08),transparent_50%)]"></div>
      
      {/* Animated background elements with premium glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-accent/8 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        <article className="space-y-8 md:space-y-10 px-2">
          <header className="space-y-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] animate-fade-in tracking-tight">
              The <span className="text-gradient">$1B+</span> Founder's Product Blueprint.
            </h1>
            <p className="text-xl sm:text-2xl text-accent font-semibold animate-fade-in" style={{ animationDelay: '0.1s' }}>
              20+ Years of Founder-Led Product & Growth Strategy.
            </p>
          </header>
          <p className="text-lg sm:text-xl text-white/90 max-w-xl leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            You have a brilliant idea, but the gap between 'ideal' and 'profitable' can feel overwhelming, or even impossible. I know that frustration. For over two decades, I've spent my career not just launching, but scaling multiple ventures to market dominance. Now, I leverage 20+ years of founder experience, market-tested frameworks, and data-driven product strategy to finally close that gap. My clients don't just launch, they see their brands skyrocket and achieve sustainable, explosive growth.
          </p>
          <div className="flex items-center pt-2">
            <ContactFormDialog
              trigger={
                <Button className="group px-8 sm:px-10 py-6 sm:py-7 text-lg sm:text-xl font-semibold bg-accent text-background hover:bg-accent/90 flex items-center gap-3 hover:scale-105 transition-all duration-500 animate-fade-in shadow-[0_20px_60px_-15px_hsl(45_93%_47%/0.4)] hover:shadow-[0_20px_80px_-15px_hsl(45_93%_47%/0.6)] shimmer" style={{ animationDelay: '0.3s' }}>
                  <span>Let's Work Together</span>
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              }
            />
          </div>
          
          {/* Premium Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative glass-premium rounded-2xl p-7 sm:p-8 text-center hover-lift border-accent/30 hover:border-accent/50 transition-all duration-500">
                <div className="text-4xl sm:text-5xl font-bold text-accent mb-3 tracking-tight">$1B+</div>
                <div className="text-sm sm:text-base text-white/90 font-medium leading-tight">eCommerce Sales<br/>Generated</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative glass-premium rounded-2xl p-7 sm:p-8 text-center hover-lift border-accent/30 hover:border-accent/50 transition-all duration-500">
                <div className="text-4xl sm:text-5xl font-bold text-accent mb-3 tracking-tight">$500M+</div>
                <div className="text-sm sm:text-base text-white/90 font-medium leading-tight">Raised via<br/>Crowdfunding</div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative glass-premium rounded-2xl p-7 sm:p-8 text-center hover-lift border-accent/30 hover:border-accent/50 transition-all duration-500">
                <div className="text-4xl sm:text-5xl font-bold text-accent mb-3 tracking-tight">23+</div>
                <div className="text-sm sm:text-base text-white/90 font-medium leading-tight">Years<br/>Experience</div>
              </div>
            </div>
          </div>
        </article>
        <aside className="relative animate-fade-in flex justify-center items-center mt-12 md:mt-0" style={{ animationDelay: '0.5s' }}>
          <div className="relative z-10 rounded-3xl overflow-hidden hover:scale-[1.03] transition-all duration-700 w-full max-w-lg mx-auto group">
            {/* Premium animated border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-accent via-accent/50 to-accent rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>
            
            {/* Image container */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-accent/30 group-hover:border-accent/60 transition-all duration-700">
              {/* Animated overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
              
              <img 
                src="/lovable-uploads/24e117d1-d69a-4745-b616-8c0f9d844a3e.png"
                alt="Giovanni Brees demonstrating product strategy with a space shuttle model against blue bokeh background"
                className="w-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
              />
              
              {/* Premium gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-40"></div>
            </div>
          </div>
          
          {/* Premium glow effects */}
          <div className="absolute -bottom-8 -right-8 w-96 h-96 bg-accent/15 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute -top-8 -left-8 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;

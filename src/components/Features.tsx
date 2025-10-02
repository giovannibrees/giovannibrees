import { Card } from "@/components/ui/card";
import { Rocket, Target, Lightbulb } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Rocket className="w-10 h-10" />,
      title: "Craft a Bulletproof Product Roadmap",
      description: "Develop the winning strategy: Stop guessing. Develop clear, de-risked roadmaps that perfectly align your business goals with proven market opportunities."
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: "Execute Flawless, High-Impact Launches",
      description: "Guarantee your market entry: Execute flawless product launches using market-tested framework to maximize immediate impact and traction."
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Engineer Sustainable, Data-Driven Growth",
      description: "Optimize for long-term profit: Implement data-driven growth loops and scaling strategies to ensure your product delivers predictable, sustainable, and explosive long-term profit."
    }
  ];

  return (
    <section id="features" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(45_93%_47%/0.05),transparent_70%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Premium Centered Header */}
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Expert Product <span className="text-gradient">Leadership</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            From concept to launch, I bring extensive experience in product development, go-to-market strategy, and startup scaling to help your business succeed.
          </p>
        </div>
        
        {/* Premium Three Column Layout */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="relative p-10 hover-lift glass-premium group transition-all duration-500 border-white/20 hover:border-accent/50 overflow-hidden"
            >
              {/* Premium background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Premium Icon with Enhanced Glow */}
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border-2 border-accent/30 group-hover:border-accent/50 shadow-2xl">
                  <div className="text-accent">
                    {feature.icon}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 relative">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-accent transition-colors duration-500 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-white/80 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

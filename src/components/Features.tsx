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
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Centered Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Expert Product Leadership
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            From concept to launch, I bring extensive experience in product development, go-to-market strategy, and startup scaling to help your business succeed.
          </p>
        </div>
        
        {/* Three Column Layout */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 bg-secondary/50 backdrop-blur-sm hover:-translate-y-2 transition-all duration-300 border-white/10 hover:border-accent/50"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center border border-accent/30">
                  <div className="text-accent">
                    {feature.icon}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-white/80 leading-relaxed">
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

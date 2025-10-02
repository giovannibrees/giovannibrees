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
    <section id="features" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Centered Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Expert Product Leadership
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            From concept to launch, I bring extensive experience in product development, go-to-market strategy, and startup scaling to help your business succeed.
          </p>
        </div>
        
        {/* Three Column Layout */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 hover-lift glass-effect group transition-all duration-300 border-white/10 hover:border-highlight/30"
            >
              {/* Prominent Icon with Gold Accent */}
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-highlight/30 to-highlight/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-highlight/20 to-highlight/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-highlight/20">
                  <div className="text-highlight">
                    {feature.icon}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-highlight transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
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

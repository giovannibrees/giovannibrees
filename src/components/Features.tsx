import { Card } from "@/components/ui/card";
import { Rocket, Target, Lightbulb } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Rocket className="w-6 h-6 text-white" />,
      title: "Craft a Bulletproof Product Roadmap",
      description: "Develop the winning strategy: Stop guessing. Develop clear, de-risked roadmaps that perfectly align your business goals with proven market opportunities."
    },
    {
      icon: <Target className="w-6 h-6 text-white" />,
      title: "Execute Flawless, High-Impact Launches",
      description: "Guarantee your market entry: Execute flawless product launches using market-tested framework to maximize immediate impact and traction."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-white" />,
      title: "Engineer Sustainable, Data-Driven Growth",
      description: "Optimize for long-term profit: Implement data-driven growth loops and scaling strategies to ensure your product delivers predictable, sustainable, and explosive long-term profit."
    }
  ];

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-white">
              Expert Product Leadership
            </h2>
            <p className="text-xl text-white/60">
              From concept to launch, I bring extensive experience in product development, go-to-market strategy, and startup scaling to help your business succeed.
            </p>
          </div>
          <div className="grid gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 hover-lift glass-effect flex items-start gap-4 group transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-white/60">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

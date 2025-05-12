
import { Card } from "@/components/ui/card";
import { Rocket, Target, Lightbulb, CheckCircle } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Rocket className="w-6 h-6 text-yellow-400" />,
      title: "Product Strategy",
      description: "Develop clear, actionable roadmaps that align with your business goals and market opportunities"
    },
    {
      icon: <Target className="w-6 h-6 text-yellow-400" />,
      title: "Launch Execution",
      description: "Execute flawless product launches with proven methodologies and market-tested frameworks"
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-yellow-400" />,
      title: "Growth Consulting",
      description: "Scale your product with data-driven strategies and optimize for sustainable growth"
    }
  ];

  const benefits = [
    "Increase conversion rates by up to 300%",
    "Reduce customer acquisition costs by 40%",
    "Accelerate time-to-market by 50%",
    "Optimize product-market fit with data-driven insights",
    "Scale your business with proven systems"
  ];

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="inline-block px-3 py-1 bg-white/10 text-yellow-400 text-xs font-medium rounded-full">METHODOLOGY</span>
            <h2 className="text-4xl font-bold text-white">
              Expert Product Leadership for Market Domination
            </h2>
            <p className="text-xl text-white/60">
              From concept to launch, I bring extensive experience in product development, go-to-market strategy, and startup scaling to help your business succeed.
            </p>
            
            <div className="space-y-4 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 hover-lift">
                  <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                  <span className="text-white/80">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 hover-lift glass-effect flex items-start gap-4 group transition-all duration-300 border-t border-white/10"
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

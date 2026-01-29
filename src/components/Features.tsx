import { Card } from "@/components/ui/card";
import { Search, Package, TrendingUp } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Search className="w-10 h-10" />,
      title: "Extract real demand (not opinions)",
      description: "We test messaging and offers in-market, fast. The goal is one thing: signals you can't fake: replies, bookings, deposits, or paid pilots."
    },
    {
      icon: <Package className="w-10 h-10" />,
      title: "Build the smallest sellable version",
      description: "We define the MVP that closes revenue, not the MVP that \"looks complete.\" Ship what customers pay for, then earn the right to expand."
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Scale what's already converting",
      description: "Once the signal is proven, we systemize acquisition: channels, creative testing, onboarding, retention. No guessing, only compounding."
    }
  ];

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Centered Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            The high-signal system
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Three moves that turn "interesting" into "paid" before you waste months building.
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

        {/* Muted footer line */}
        <p className="text-center text-sm text-white/50 mt-12">
          SaaS-focused. Built from 20+ years of launches and product strategy.
        </p>
      </div>
    </section>
  );
};

export default Features;


import { Card } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Giovanni's strategic insights and execution capabilities transformed our product launch from ordinary to extraordinary.",
      author: "Alex Chen",
      role: "CEO, TechVision Inc."
    },
    {
      quote: "Working with Giovanni helped us achieve product-market fit faster than we ever thought possible.",
      author: "Sarah Martinez",
      role: "Founder, GrowthX"
    },
    {
      quote: "His approach to product development and market strategy is both innovative and results-driven.",
      author: "David Park",
      role: "CTO, LaunchPad"
    }
  ];

  return (
    <div className="py-20 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-foreground text-center mb-4">
          Client Success Stories
        </h2>
        <p className="text-xl text-foreground/60 text-center mb-12 max-w-2xl mx-auto">
          Here's what founders and executives say about working with me
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover-lift glass-effect">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-accent" />
              </div>
              <p className="text-foreground/80 mb-4 italic">{testimonial.quote}</p>
              <div className="text-foreground font-semibold">{testimonial.author}</div>
              <div className="text-foreground/60 text-sm">{testimonial.role}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

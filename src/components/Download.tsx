
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";

const Download = () => {
  return (
    <div className="py-20 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Ready to Guarantee Your Next 12 Months of Growth?
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Stop guessing and start executing. Let's discuss how we can turn your vision into a successful, scalable business. Your strategy session is the first step to guaranteed growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactFormDialog
              trigger={
                <Button className="px-8 py-6 text-lg glass-effect hover:bg-white/10 flex items-center gap-2">
                  <span className="hidden sm:inline">Ready to Guarantee Your Next 12 Months of Growth?</span>
                  <span className="sm:hidden">Let's Guarantee Your Growth</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;

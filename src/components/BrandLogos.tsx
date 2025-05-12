
import React from 'react';

const BrandLogos = () => {
  return (
    <section className="py-16 bg-background relative">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-white mb-2">Trusted by Industry Leaders</h2>
          <p className="text-white/60">Companies I've worked with to drive explosive growth</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center">
          {/* These are placeholder divs - replace with actual logos */}
          <div className="h-12 w-32 bg-white/10 rounded-md flex items-center justify-center text-white/50 hover-lift">LOGO 1</div>
          <div className="h-12 w-32 bg-white/10 rounded-md flex items-center justify-center text-white/50 hover-lift">LOGO 2</div>
          <div className="h-12 w-32 bg-white/10 rounded-md flex items-center justify-center text-white/50 hover-lift">LOGO 3</div>
          <div className="h-12 w-32 bg-white/10 rounded-md flex items-center justify-center text-white/50 hover-lift">LOGO 4</div>
          <div className="h-12 w-32 bg-white/10 rounded-md flex items-center justify-center text-white/50 hover-lift">LOGO 5</div>
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;

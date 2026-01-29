const About = () => {
  return (
    <section id="about" className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-background">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          About Giovanni
        </h2>
        <div className="space-y-5 text-lg sm:text-xl text-white/80 leading-relaxed">
          <p>
            I'm Giovanni Brees — a multi-time founder, product strategist, and growth partner. Over 20+ years, I've helped teams bring thousands of products to market and supported launches that collectively generated $500M+ in market value.
          </p>
          <p>
            Today my focus is SaaS. After launching and scaling my first SaaS, I'm building my second venture and helping founders avoid the most expensive mistake: building based on polite feedback instead of paying-customer signals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

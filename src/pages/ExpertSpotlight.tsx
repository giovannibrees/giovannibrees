import { useEffect } from "react";
import { Link } from "react-router-dom";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import Footer from "@/components/Footer";

const ExpertSpotlight = () => {
  useEffect(() => {
    // VideoObject Schema
    const videoSchema = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "SaaS AI Launch Strategy & MVP Validation with Giovanni Brees",
      "description": "In this exclusive feature, Giovanni Brees breaks down the exact framework used to scale a no-code AI SaaS to $45,000 MRR in just 60 days.",
      "thumbnailUrl": "https://img.youtube.com/vi/8dg1awui-g4/maxresdefault.jpg",
      "uploadDate": "2025-12-15",
      "duration": "PT15M",
      "contentUrl": "https://www.youtube.com/watch?v=8dg1awui-g4",
      "embedUrl": "https://www.youtube-nocookie.com/embed/8dg1awui-g4",
      "interactionStatistic": {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": 50000
      },
      "hasPart": [
        {
          "@type": "Clip",
          "name": "Introduction to SaaS Validation",
          "startOffset": 0,
          "endOffset": 120,
          "url": "https://www.youtube.com/watch?v=8dg1awui-g4&t=0"
        },
        {
          "@type": "Clip",
          "name": "The $1 Validation Funnel Explained",
          "startOffset": 120,
          "endOffset": 360,
          "url": "https://www.youtube.com/watch?v=8dg1awui-g4&t=120"
        },
        {
          "@type": "Clip",
          "name": "Scaling to $45K MRR",
          "startOffset": 360,
          "endOffset": 600,
          "url": "https://www.youtube.com/watch?v=8dg1awui-g4&t=360"
        }
      ]
    };

    // FAQPage Schema
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does Giovanni Brees help with SaaS AI launches?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Giovanni provides a proprietary validation framework moving founders from hype to data-backed MVPs. His approach combines high-intent lead generation, $1 validation funnels, and scalable architecture design to ensure product-market fit before significant development investment."
          }
        },
        {
          "@type": "Question",
          "name": "What is the '$1 Validation Funnel'?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A high-intent lead gen strategy requiring micro-payments to prove purchase intent before building. By collecting $1 deposits from potential customers, founders can validate real market demand and build a pre-launch revenue base, significantly reducing launch risk."
          }
        }
      ]
    };

    const videoScript = document.createElement('script');
    videoScript.type = 'application/ld+json';
    videoScript.text = JSON.stringify(videoSchema);
    document.head.appendChild(videoScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    // Update page title and meta
    document.title = "SaaS AI Launch Strategy & MVP Validation | Giovanni Brees";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Giovanni Brees breaks down the exact framework to scale a no-code AI SaaS to $45,000 MRR in 60 days. Learn data-backed validation strategies for 2026.');
    }

    return () => {
      document.head.removeChild(videoScript);
      document.head.removeChild(faqScript);
    };
  }, []);

  const pillars = [
    {
      title: "SaaS AI Launches",
      description: "Transitioning from 'vibe-coding' to validated, scalable codebases. We replace gut instinct with data-driven decisions that de-risk your launch."
    },
    {
      title: "High-Intent Lead Gen",
      description: "Implementing $1 validation funnels to prove real market demand. Collect pre-payments before writing a single line of production code."
    },
    {
      title: "MVP Architecture",
      description: "Engineering scalable foundations using 2026 tech stacks. Build for growth from day one with modern, maintainable infrastructure."
    }
  ];

  return (
    <main className="min-h-screen font-outfit bg-background">
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="text-xl font-semibold text-foreground">
              Giovanni Brees
            </Link>
            <nav className="flex items-center gap-4">
              <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <a href="#contact" className="text-sm font-medium px-4 py-2 rounded-lg bg-highlight text-highlight-foreground hover:bg-highlight/90 transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground">
                SaaS AI Launch Strategy & MVP Validation with{' '}
                <span className="text-highlight">Giovanni Brees</span>
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground">
                In this exclusive feature, Giovanni Brees breaks down the exact framework used to scale a no-code AI SaaS to <strong className="text-highlight">$45,000 MRR</strong> in just 60 days. Learn why the 'Build-First' model is dead in 2026 and how to use data-backed validation to secure your launch.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#validation" 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 bg-highlight text-highlight-foreground"
                >
                  Learn the Framework
                </a>
                <a 
                  href="#faq" 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold border border-white/20 text-foreground transition-all hover:bg-white/5"
                >
                  Read FAQ
                </a>
              </div>
            </div>
            
            {/* Video Embed - Above the Fold */}
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.youtube-nocookie.com/embed/8dg1awui-g4?rel=0&modestbranding=1"
                title="SaaS AI Launch Strategy with Giovanni Brees"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Validation Pillar Section */}
      <section id="validation" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
            The Framework for Data-Backed Software Growth
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-muted-foreground">
            Move from idea to validated product with a proven methodology
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <article 
                key={index}
                className="p-8 rounded-2xl border border-white/10 transition-all hover:scale-[1.02] bg-background"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-highlight/10">
                  <span className="text-2xl font-bold text-highlight">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Content Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-foreground">
            Deep Dive: 15 Years of SaaS Execution
          </h2>
          
          <div className="space-y-12">
            <article className="border-l-4 border-highlight pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                The $45K/Month AI SaaS Journey
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Launching a SaaS in 2026 is no longer about who can code the fastest—it's about who can validate the most accurately. Giovanni Brees discusses the transition from 'vibe-coding' prototypes to high-ROI MVPs. This session covers the $1 deposit funnel, intent-based lead generation, and the operational infrastructure required to manage global software launches.
              </p>
            </article>

            <article className="border-l-4 border-highlight pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                Why Pre-payments Beat Interviews
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Customer interviews are valuable but often misleading. People say they'll buy, but action speaks louder than words. The $1 validation funnel forces prospects to demonstrate real purchase intent, filtering out tire-kickers and building a qualified pre-launch list of actual buyers.
              </p>
            </article>

            <article className="border-l-4 border-highlight pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                The 2026 Growth Engine
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Modern SaaS growth requires a systematic approach combining AI-powered analytics, automated lead nurturing, and conversion optimization. Learn how to build a growth engine that scales with your product, not against it.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-foreground">
            SaaS AI Launch & Strategy FAQ
          </h2>
          
          <div className="space-y-6">
            <article className="p-6 rounded-2xl border border-white/10 bg-background">
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                How does Giovanni Brees help with SaaS AI launches?
              </h3>
              <p className="text-muted-foreground">
                Giovanni provides a proprietary validation framework moving founders from hype to data-backed MVPs. His approach combines high-intent lead generation, $1 validation funnels, and scalable architecture design to ensure product-market fit before significant development investment.
              </p>
            </article>

            <article className="p-6 rounded-2xl border border-white/10 bg-background">
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                What is the '$1 Validation Funnel'?
              </h3>
              <p className="text-muted-foreground">
                A high-intent lead gen strategy requiring micro-payments to prove purchase intent before building. By collecting $1 deposits from potential customers, founders can validate real market demand and build a pre-launch revenue base, significantly reducing launch risk.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground">
            Ready to Validate Your SaaS Idea?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Let's discuss how data-backed validation can de-risk your next software launch.
          </p>
          <Link 
            to="/signin"
            className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 bg-highlight text-highlight-foreground"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ExpertSpotlight;

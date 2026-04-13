import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { Play } from "lucide-react";
import saasCover from "@/assets/saas-cover.png";

const ExpertSpotlight = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const baseUrl = "https://giovannibrees.com/saas-ai-launch-framework";
    const logoUrl = "https://giovannibrees.com/lovable-uploads/0d987092-86a6-4cf3-9049-078b98abee17.png";
    const ogImageUrl = "https://giovannibrees.com/lovable-uploads/b1a5eac0-185d-45fc-9739-28b7b67ba00b.png";

    // Update page title and meta
    document.title = "SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code | Giovanni Brees";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'The framework used to scale Meet Oscar to $45,000 MRR in 60 days using validation funnels, rapid landing page testing, and value-first growth loops.');
    }

    // Set canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = baseUrl;

    // Open Graph tags
    const ogTags = [
      { property: 'og:title', content: 'SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code | Giovanni Brees' },
      { property: 'og:description', content: 'The framework used to scale Meet Oscar to $45,000 MRR in 60 days using validation funnels, rapid landing page testing, and value-first growth loops.' },
      { property: 'og:url', content: baseUrl },
      { property: 'og:type', content: 'article' },
      { property: 'og:site_name', content: 'Giovanni Brees' },
      { property: 'og:image', content: ogImageUrl }
    ];

    ogTags.forEach(tag => {
      let meta = document.querySelector(`meta[property="${tag.property}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', tag.property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', tag.content);
    });

    // Twitter tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code | Giovanni Brees' },
      { name: 'twitter:description', content: 'The framework used to scale Meet Oscar to $45,000 MRR in 60 days using validation funnels, rapid landing page testing, and value-first growth loops.' },
      { name: 'twitter:image', content: ogImageUrl }
    ];

    twitterTags.forEach(tag => {
      let meta = document.querySelector(`meta[name="${tag.name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', tag.name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', tag.content);
    });

    // BlogPosting JSON-LD
    const blogPostingSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${baseUrl}#blogposting`,
      "mainEntityOfPage": { "@type": "WebPage", "@id": baseUrl },
      "headline": "SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code",
      "alternativeHeadline": "The Giovanni Brees Framework: Scaling SaaS AI to $45k MRR",
      "description": "The framework used to scale Meet Oscar to $45,000 MRR in 60 days using validation funnels, rapid landing page testing, and value-first growth loops.",
      "datePublished": "2025-01-15",
      "dateModified": "2025-01-29",
      "author": { "@type": "Person", "name": "Giovanni Brees", "url": "https://giovannibrees.com" },
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com",
        "logo": { "@type": "ImageObject", "url": logoUrl }
      },
      "image": [ogImageUrl],
      "inLanguage": "en",
      "articleSection": "Marketing Strategy",
      "keywords": [
        "SaaS validation",
        "MRR growth",
        "AI automation",
        "product launch strategy",
        "Meet Oscar",
        "go-to-market",
        "validation funnel",
        "prepayment validation"
      ],
      "isAccessibleForFree": true,
      "video": { "@id": `${baseUrl}#video` }
    };

    // VideoObject JSON-LD
    const videoSchema = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${baseUrl}#video`,
      "name": "SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code",
      "description": "Giovanni Brees breaks down the framework used to scale Meet Oscar to $45,000 MRR in 60 days without writing code, focusing on validation funnels and growth systems.",
      "thumbnailUrl": ["https://img.youtube.com/vi/8dg1awui-g4/maxresdefault.jpg"],
      "contentUrl": "https://www.youtube.com/watch?v=8dg1awui-g4",
      "embedUrl": "https://www.youtube.com/embed/8dg1awui-g4",
      "uploadDate": "2025-12-15",
      "duration": "PT15M",
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com",
        "logo": { "@type": "ImageObject", "url": logoUrl }
      }
    };

    // FAQPage JSON-LD
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${baseUrl}#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I build a SaaS with zero dev experience?",
          "acceptedAnswer": { "@type": "Answer", "text": "In 2026, the barrier to entry is no longer code; it's validation. I used Lovable to build the first version of Meet Oscar quickly, then improved it after the market proved it wanted it." }
        },
        {
          "@type": "Question",
          "name": "Why do you prefer Meta Ads over Google Ads for validation?",
          "acceptedAnswer": { "@type": "Answer", "text": "Meta often delivers a lower cost per lead during early validation, making it easier to test many ICPs and landing-page angles quickly. Google Ads becomes more efficient once search intent is clear." }
        },
        {
          "@type": "Question",
          "name": "What is the most important metric during a launch?",
          "acceptedAnswer": { "@type": "Answer", "text": "Prepayments. A waitlist shows interest, but a credit card shows commitment. A small deposit proves the problem is painful enough to pay for before the product is fully built." }
        },
        {
          "@type": "Question",
          "name": "How can I find high-intent leads for a new AI SaaS without a massive budget?",
          "acceptedAnswer": { "@type": "Answer", "text": "Use a dual-track approach: hyper-niche Meta targeting to validate ICPs quickly, and value-first community engagement where people already describe the pain in their own words." }
        },
        {
          "@type": "Question",
          "name": "Is cold outreach better than paid ads for SaaS validation?",
          "acceptedAnswer": { "@type": "Answer", "text": "For rapid validation, paid testing can produce faster, cleaner data across multiple audiences. Cold outreach is harder to scale when you need fast iteration and comparable results." }
        },
        {
          "@type": "Question",
          "name": "What is the fastest way to scale a SaaS from $0 to $45,000 MRR?",
          "acceptedAnswer": { "@type": "Answer", "text": "Validate first, then reinvest aggressively into what already converts, and add a referral loop so customers drive growth. Focus on compounding channels rather than one-off spikes." }
        },
        {
          "@type": "Question",
          "name": "How do you manage the technical debt of a \"vibe-coded\" MVP while scaling?",
          "acceptedAnswer": { "@type": "Answer", "text": "Keep the prototype running while building the production version in parallel. When security and reliability requirements rise, hire stronger technical talent to rebuild the foundation without pausing growth." }
        },
        {
          "@type": "Question",
          "name": "Why is a \"Prepayment\" better than a waitlist?",
          "acceptedAnswer": { "@type": "Answer", "text": "A waitlist is a soft signal; a prepayment is a hard signal. Even a small deposit filters for real demand and helps you invest with confidence." }
        }
      ]
    };

    // BreadcrumbList JSON-LD
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${baseUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://giovannibrees.com/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://giovannibrees.com/contact" },
        { "@type": "ListItem", "position": 3, "name": "SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code", "item": baseUrl }
      ]
    };

    // Create and append all schema scripts
    const blogPostingScript = document.createElement('script');
    blogPostingScript.type = 'application/ld+json';
    blogPostingScript.text = JSON.stringify(blogPostingSchema);
    document.head.appendChild(blogPostingScript);

    const videoScript = document.createElement('script');
    videoScript.type = 'application/ld+json';
    videoScript.text = JSON.stringify(videoSchema);
    document.head.appendChild(videoScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.text = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(breadcrumbScript);

    return () => {
      document.head.removeChild(blogPostingScript);
      document.head.removeChild(videoScript);
      document.head.removeChild(faqScript);
      document.head.removeChild(breadcrumbScript);
      document.title = "Giovanni Brees";
      if (metaDesc) {
        metaDesc.setAttribute('content', '');
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b" style={{ backgroundColor: 'rgba(18, 18, 18, 0.95)', borderColor: '#1E2732', backdropFilter: 'blur(12px)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
            <nav className="flex items-center gap-6">
              <Link to="/" className="text-sm font-medium transition-colors hover:opacity-80" style={{ color: '#A7B1C2' }}>
                Home
              </Link>
              <a href="#contact" className="text-sm font-medium transition-colors px-4 py-2 rounded-lg" style={{ backgroundColor: '#00F0FF', color: '#121212' }}>
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section with Video */}
      <section className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight" style={{ color: '#EAF0F7' }}>
                SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code
              </h1>
              {/* Personal Note */}
              <div className="p-6 rounded-xl border-l-4" style={{ backgroundColor: 'rgba(0, 240, 255, 0.05)', borderColor: '#00F0FF' }}>
                <p className="text-lg leading-relaxed italic" style={{ color: '#EAF0F7' }}>
                  "I sat down with SaaS Mastery to discuss why 90% of SaaS startups are still 'vibe-coding' their way to failure. Here is the framework we used to change that."
                </p>
                <p className="mt-2 font-semibold" style={{ color: '#00F0FF' }}>— Giovanni</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#mastery-breakdown" 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                  style={{ backgroundColor: '#00F0FF', color: '#121212' }}
                >
                  Read the Breakdown
                </a>
                <a 
                  href="#faq" 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold border transition-all hover:opacity-80"
                  style={{ borderColor: '#1E2732', color: '#EAF0F7' }}
                >
                  Read FAQ
                </a>
              </div>
            </div>
            
            {/* Video Embed with Cover */}
            <div className="relative aspect-video rounded-2xl overflow-hidden" style={{ boxShadow: '0 25px 50px -12px rgba(0, 240, 255, 0.15)' }}>
              {!isPlaying && (
                <div 
                  className="absolute inset-0 z-10 cursor-pointer group"
                  onClick={() => setIsPlaying(true)}
                >
                  <img 
                    src={saasCover} 
                    alt="SaaS AI Mastery - $45k MRR in 2 Months"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg" style={{ backgroundColor: '#00F0FF' }}>
                      <Play className="w-8 h-8 fill-black ml-1" style={{ color: '#121212' }} />
                    </div>
                  </div>
                </div>
              )}
              <iframe
                src={isPlaying ? "https://www.youtube-nocookie.com/embed/8dg1awui-g4?rel=0&modestbranding=1&autoplay=1" : "https://www.youtube-nocookie.com/embed/8dg1awui-g4?rel=0&modestbranding=1"}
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

      {/* The Mastery Breakdown Section */}
      <section id="mastery-breakdown" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0D0D0D' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: '#EAF0F7' }}>
            The Giovanni Brees Framework: Scaling SaaS AI to $45k MRR
          </h2>

          {/* Intro Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              I've spent 15 years at the intersection of growth systems and rapid validation. In that time, I've helped bring over 4,500 products to market and raised more than $504 million in crowdfunding. When people ask me what the secret is, they expect a complex answer about algorithms or secret ad hacks.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              The truth is much simpler: I don't guess. In 2026, "vibe-coding" and AI make it possible to build a product in a weekend. But building isn't the challenge. The challenge is validating the market before you burn your capital. When I built Meet Oscar, my AI email assistant, I didn't start with a dev team or a venture round. I started with a $5,000 budget and a refusal to build anything until the market proved it wanted it.
            </p>
            <p className="text-lg leading-relaxed font-semibold" style={{ color: '#EAF0F7' }}>
              Here is the exact framework I used to scale Meet Oscar to $45,000 in Monthly Recurring Revenue (MRR) in just 60 days.
            </p>

            {/* The Trap Section */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              The Trap: Founder's Expansion Disorder
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              Most founders suffer from what I call "Founder's Expansion Disorder." They spend weeks fine-tuning a logo, finding the perfect brand colors, and debating features that don't exist yet.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              When I started Meet Oscar, my logo took five minutes in PowerPoint. I took a print screen and threw it on a page. Why? Because a logo doesn't validate a business.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              If you're spending more than a few hours on your "brand" before you have a single signup, you're playing house. You're avoiding the scary part: finding out if people actually care about your solution.
            </p>

            {/* Validation Funnel Section */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              The Validation Funnel: Why Interest is a Lie
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              The biggest mistake founders make is asking friends and family for feedback. They'll tell you "it's a great idea" because they like you. That is not validation; that is a polite conversation.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              For Meet Oscar, we didn't build an MVP first. We built a Validation Funnel.
            </p>
            <ul className="space-y-4 mt-6">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.1)', color: '#00F0FF' }}>1</span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>The Landing Page:</strong>
                  <span style={{ color: '#A7B1C2' }}> A simple one-pager that clearly explained the pain point (email overload).</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.1)', color: '#00F0FF' }}>2</span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>The Waiting List:</strong>
                  <span style={{ color: '#A7B1C2' }}> We invited people to sign up for early access. This proved interest, but interest is still a "soft" signal.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.1)', color: '#00F0FF' }}>3</span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>The Prepayment (The Truth Anchor):</strong>
                  <span style={{ color: '#A7B1C2' }}> This is the key. When someone signed up, they were placed at the back of the line (e.g., number 1,000). We offered them a deal: "Pay $5 now to jump the queue." If you put $5 down, you moved into the first 100 users. That $5 deposit is the difference between a "fan" and a "customer." When people are willing to open their wallets—even for a small amount—before the product is even live, you have found a real problem.</span>
                </div>
              </li>
            </ul>

            {/* Testing Niches Section */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              Testing 15 Niches with 200 Landing Pages
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              We didn't just throw spaghetti at the wall. We used tools like Lovable to create over 200 variations of our landing pages. We targeted 15 distinct Ideal Customer Profiles (ICPs), from lawyers and insurance agents to support teams and B2C Gmail users.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              Each page was precisely tailored. If we were talking to lawyers, we used legal-specific imagery and language. We used Meta Ads for this initial phase because the cost per lead (CPL) was significantly lower than Google Ads.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              We monitored which ICPs had the highest prepayment rates. Surprisingly, we found that B2C users were desperate for email help, while the "support agent" market we initially favored had a lead time that was too long for a lean startup. We followed the data, not our assumptions.
            </p>

            {/* Vibe-Coding Section with Image */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              Vibe-Coding: The Weekend MVP
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              I am not a developer. I have zero coding experience. But in 2026, that isn't a barrier. I built the first version of Meet Oscar over a single weekend using Lovable.
            </p>


            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              I didn't worry about perfect architecture. I prompted the front end, connected it to the ChatGPT API, and launched. It was "vibe-coded"—held together by API keys and optimism—but it worked. It solved the core problem: drafting replies in my voice.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              The first MVP didn't have WhatsApp or Instagram integrations, even though our "ego" told us we needed them. We focused on one thing: the quality of the email reply.
            </p>

            {/* Scaling Section */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              Scaling the Engine to $45k MRR
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              Once the MVP was live and the waitlist was converting, we moved into the "Growth Engine" phase.
            </p>
            <ul className="space-y-4 mt-6">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-2 h-2 mt-3 rounded-full" style={{ backgroundColor: '#00F0FF' }}></span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>Reinvest Everything:</strong>
                  <span style={{ color: '#A7B1C2' }}> Every dollar that came in from subscriptions went straight back into Meta and Google Ads. We weren't looking to take a salary; we were looking to own the market.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-2 h-2 mt-3 rounded-full" style={{ backgroundColor: '#00F0FF' }}></span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>Reddit Marketing:</strong>
                  <span style={{ color: '#A7B1C2' }}> We didn't just spam links. We engaged. We found people complaining about "task switching" and email fatigue. We provided value first, then mentioned Meet Oscar as the solution.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-2 h-2 mt-3 rounded-full" style={{ backgroundColor: '#00F0FF' }}></span>
                <div>
                  <strong style={{ color: '#EAF0F7' }}>The Viral Loop:</strong>
                  <span style={{ color: '#A7B1C2' }}> We gave users free months of access for every successful referral they brought in. This turned our early adopters into our sales force.</span>
                </div>
              </li>
            </ul>

            {/* Hiring Section */}
            <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              When to Fire Yourself: Hiring A-Players
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              As the MRR grew, the "vibe-code" started to break. We needed security (CASA 2 approval for Google) and a custom Language Learning Model (LLM) to ensure we weren't just a wrapper on top of OpenAI.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              This is where many founders fail: they try to stay the employee of their own company. I realized early that I needed a technical co-founder who was better at AI than I was. I stopped touching the code and started focusing on leadership.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              My rule for 2026: Hire A-players before you pay yourself a massive salary. If you hire someone who is better at their job than you are, your ego might take a hit, but your bank account will thank you.
            </p>

            {/* Final Advice Section */}
            <h3 className="text-xl sm:text-2xl font-bold mt-12 mb-4" style={{ color: '#EAF0F7' }}>
              Final Advice for 2026 Founders
            </h3>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B1C2' }}>
              If you're sitting on a SaaS idea, stop fine-tuning your logo.
            </p>
            <ol className="space-y-3 mt-6 list-decimal list-inside" style={{ color: '#A7B1C2' }}>
              <li className="text-lg">Build a landing page today.</li>
              <li className="text-lg">Run $500 of ads.</li>
              <li className="text-lg">Ask for a $5 deposit.</li>
            </ol>
            <p className="text-lg leading-relaxed mt-6 font-semibold" style={{ color: '#EAF0F7' }}>
              If nobody pays, you don't have a business; you have a hobby. If they do pay, you have the foundation of a $45k/month engine.
            </p>
          </div>

        </div>
      </section>

      {/* Growth Roadmap Section */}
      <section id="growth-roadmap" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0D0D0D' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#EAF0F7' }}>
            Visualizing the Growth Engine
          </h2>
          <p className="text-lg mb-12" style={{ color: '#A7B1C2' }}>
            The complete roadmap from zero to $45k MRR, broken into three distinct phases:
          </p>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 hidden md:block" style={{ backgroundColor: '#00F0FF', opacity: 0.3 }} />

            {/* Phase 1: Validation */}
            <div className="relative flex gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold z-10" style={{ backgroundColor: '#00F0FF', color: '#121212' }}>
                1
              </div>
              <div className="flex-1 p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold" style={{ color: '#EAF0F7' }}>Validation</h3>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.15)', color: '#00F0FF' }}>
                    $0 - $1k MRR
                  </span>
                </div>
                <p style={{ color: '#A7B1C2' }}>
                  200 landing page variations, hyper-targeted Meta ads, and $5 queue-jump prepayments to validate demand before building.
                </p>
              </div>
            </div>

            {/* Phase 2: Traction */}
            <div className="relative flex gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold z-10" style={{ backgroundColor: '#00F0FF', color: '#121212' }}>
                2
              </div>
              <div className="flex-1 p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold" style={{ color: '#EAF0F7' }}>Traction</h3>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.15)', color: '#00F0FF' }}>
                    $1k - $10k MRR
                  </span>
                </div>
                <p style={{ color: '#A7B1C2' }}>
                  Reinvesting 100% of revenue into winning ad sets and building organic growth through value-first Reddit engagement.
                </p>
              </div>
            </div>

            {/* Phase 3: Scale */}
            <div className="relative flex gap-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold z-10" style={{ backgroundColor: '#00F0FF', color: '#121212' }}>
                3
              </div>
              <div className="flex-1 p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold" style={{ color: '#EAF0F7' }}>Scale</h3>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{ backgroundColor: 'rgba(0, 240, 255, 0.15)', color: '#00F0FF' }}>
                    $10k - $45k MRR
                  </span>
                </div>
                <p style={{ color: '#A7B1C2' }}>
                  Implementing viral referral loops and hiring A-players to replace the "vibe-coded" prototype with a custom, secure LLM architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12" style={{ color: '#EAF0F7' }}>
            Common Questions on SaaS AI Validation & Growth
          </h2>
          
          <div className="space-y-6">
            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                How can I build a SaaS with zero dev experience?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                As I discussed in the interview, I am not a developer. I used Lovable to "vibe-code" the first version of Meet Oscar over a weekend just by prompting. In 2026, the barrier to entry is no longer code—it's your ability to validate your idea.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                Why do you prefer Meta Ads over Google Ads for validation?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                For testing new software concepts, Meta often offers a lower cost per lead (CPL). It's about education and building trust early on. Once the product is live and there is clear search intent, then we layer on Google Ads to capture that demand.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                What is the most important metric during a launch?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                It isn't signups; it's prepayments. A waitlist shows interest, but a credit card shows commitment. If you can get someone to pay $5 to jump a queue for a product that hasn't fully launched yet, you know you have a winner.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                How can I find high-intent leads for a new AI SaaS without a massive budget?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                Giovanni Brees recommends a two-pronged approach: hyper-niche Meta targeting and Value-First Reddit engagement. Instead of broad interest groups, narrow your ads down to specific ICPs (e.g., insurance lawyers vs. corporate lawyers) to keep CPL (Cost Per Lead) at pennies. On Reddit, don't sell; solve. Find threads where people complain about a specific manual task (like email fatigue or "task switching") and share your framework for solving it, mentioning your tool as the automation layer.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                Is cold outreach better than paid ads for SaaS validation?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                For rapid validation, Brees prefers paid ads on Meta because they allow you to test 15+ different audiences simultaneously using 200+ landing page variations. Cold outreach is difficult to scale for data-gathering, whereas ads provide immediate feedback on which niche is actually willing to pay.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                What is the fastest way to scale a SaaS from $0 to $45,000 MRR?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                The "Brees Framework" focuses on Aggressive Reinvestment and Viral Loops. Once you have a validated MVP, every dollar of revenue should be funneled back into the winning ad sets identified during the validation phase. Simultaneously, implement a referral system where users get free access months for every successful signup they bring in, turning your customer base into a growth engine.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                How do you manage the technical debt of a "Vibe-Coded" MVP while scaling?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                You don't try to fix the "vibe-code" while scaling; you build the professional version in parallel. Brees hit a breaking point when scaling required CASA 2 security approval for Google and custom LLM stability. At this stage, you must hire a technical co-founder or A-player developers to architect a robust backend while your prototype continues to handle the front-end growth.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                How do I find high-intent leads for a new AI SaaS?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                For Meet Oscar, I used a dual-track system: hyper-niche Meta Ads and "Value-First" Reddit engagement. On Meta, I created 200+ landing pages to test 15 different audiences, keeping signups at pennies. On Reddit, I didn't pitch; I solved. I found users struggling with "task-switching" and email fatigue, offered a framework to help, and mentioned the tool only as the automation layer.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                What is the fastest way to go from $0 to $45,000 MRR?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                The key is Aggressive Reinvestment. Once we saw which landing pages converted, we funneled every dollar of revenue back into those winning ad sets. We also built a Viral Loop where users earned free months for referring friends, turning our early adopters into a global sales force.
              </p>
            </article>

            <article className="p-6 rounded-2xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF0F7' }}>
                Why is a "Prepayment" better than a waitlist?
              </h3>
              <p style={{ color: '#A7B1C2' }}>
                A waitlist shows interest; a credit card shows commitment. By charging a $5 deposit to "jump the queue," I filtered out the noise and focused only on customers with a high pain point. Only after people paid did I invest in moving from a "vibe-coded" prototype to a full team.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#121212' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ color: '#EAF0F7' }}>
            Ready to Validate Your SaaS Idea?
          </h2>
          <p className="mb-8" style={{ color: '#A7B1C2' }}>
            Let's discuss how data-backed validation can de-risk your next software launch.
          </p>
          <Link 
            to="/signin"
            className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            style={{ backgroundColor: '#00F0FF', color: '#121212' }}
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

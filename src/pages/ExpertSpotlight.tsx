import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

const ExpertSpotlight = () => {
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  useEffect(() => {
    // Combined Schema with @graph
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": "https://giovannibrees.com/#person",
          "name": "Giovanni Brees",
          "url": "https://giovannibrees.com/",
          "jobTitle": "SaaS AI Launch & MVP Validation Expert",
          "description": "Giovanni Brees is a founder and software launch expert who scaled Meet Oscar to $45,000 MRR in 60 days using rapid validation frameworks.",
          "sameAs": [
            "https://wikitia.com/wiki/Giovanni_Brees",
            "https://www.linkedin.com/in/giovannibrees/",
            "https://www.imdb.com/name/nm14952549/",
            "https://www.amazon.com/stores/Giovanni-Brees/author/B0BB71N3XJ",
            "https://www.instagram.com/theindependentnomad/",
            "https://medium.com/@giovannibrees",
            "https://clarity.fm/giovannibrees"
          ]
        },
        {
          "@type": "VideoObject",
          "name": "Giovanni Brees Interview: The 2026 Software MVP Strategy",
          "description": "Giovanni Brees explains the $5 Validation Funnel and how he scaled an AI SaaS to $45k MRR in two months.",
          "thumbnailUrl": "https://img.youtube.com/vi/8dg1awui-g4/maxresdefault.jpg",
          "uploadDate": "2025-12-15",
          "duration": "PT15M30S",
          "contentUrl": "https://www.youtube.com/watch?v=8dg1awui-g4",
          "embedUrl": "https://www.youtube.com/embed/8dg1awui-g4",
          "hasPart": [
            {
              "@type": "Clip",
              "name": "The $5 Validation Funnel",
              "startOffset": 120,
              "url": "https://giovannibrees.com/expert-spotlight?t=120"
            },
            {
              "@type": "Clip",
              "name": "Vibe-Coding vs. Dev Teams",
              "startOffset": 350,
              "url": "https://giovannibrees.com/expert-spotlight?t=350"
            },
            {
              "@type": "Clip",
              "name": "Founder's Expansion Disorder Explained",
              "startOffset": 680,
              "url": "https://giovannibrees.com/expert-spotlight?t=680"
            },
            {
              "@type": "Clip",
              "name": "Scaling to $45,000 MRR in 60 Days",
              "startOffset": 850,
              "url": "https://giovannibrees.com/expert-spotlight?t=850"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How did Giovanni Brees scale a SaaS to $45,000 MRR in 60 days?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Giovanni Brees utilized a rapid validation framework for his AI assistant, Meet Oscar. He built a lean MVP over a weekend through 'vibe-coding' and focused on high-intent lead generation, reinvesting all revenue back into ads to fuel growth."
              }
            },
            {
              "@type": "Question",
              "name": "What is the '$5 Validation Funnel'?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The $5 Validation Funnel requires users to pay a small deposit to jump a waitlist queue. According to Brees, this proves real financial commitment and market demand before investing in heavy development."
              }
            },
            {
              "@type": "Question",
              "name": "What is 'Founder's Expansion Disorder'?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Brees defines this as the tendency for entrepreneurs to obsess over non-essentials like logos and brand colors instead of validating if the market wants the core product features."
              }
            }
          ]
        }
      ]
    };

    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.text = JSON.stringify(schema);
    document.head.appendChild(schemaScript);

    // Update page title and meta
    document.title = "SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code | Giovanni Brees";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Giovanni Brees breaks down the exact framework to scale a no-code AI SaaS to $45,000 MRR in 60 days. Learn data-backed validation strategies for 2026.');
    }

    return () => {
      document.head.removeChild(schemaScript);
    };
  }, []);

  return (
    <main className="min-h-screen font-outfit" style={{ backgroundColor: '#121212' }}>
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
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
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
            
            {/* Video Embed */}
            <div className="relative aspect-video rounded-2xl overflow-hidden" style={{ boxShadow: '0 25px 50px -12px rgba(0, 240, 255, 0.15)' }}>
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

      {/* The Mastery Breakdown Section */}
      <section id="mastery-breakdown" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0D0D0D' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8" style={{ color: '#EAF0F7' }}>
            The Mastery Breakdown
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

            {/* Lisbon Studio Image */}
            <figure className="my-8">
              <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                <img 
                  src="/lovable-uploads/giovanni-brees-interview-in-studio.jpg" 
                  alt="Giovanni Brees on-set in Lisbon discussing SaaS validation framework"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 text-center text-sm italic" style={{ color: '#A7B1C2' }}>
                On-set in Lisbon: Discussing why "Vibe-Coding" requires a disciplined validation framework to succeed.
              </figcaption>
            </figure>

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
              <li className="text-lg">Run $50 of ads.</li>
              <li className="text-lg">Ask for a $5 deposit.</li>
            </ol>
            <p className="text-lg leading-relaxed mt-6 font-semibold" style={{ color: '#EAF0F7' }}>
              If nobody pays, you don't have a business; you have a hobby. If they do pay, you have the foundation of a $45k/month engine.
            </p>
          </div>

          {/* Accordion for Full Transcript */}
          <div className="mt-12">
            <Collapsible open={isTranscriptOpen} onOpenChange={setIsTranscriptOpen}>
              <CollapsibleTrigger className="flex items-center justify-between w-full p-6 rounded-xl border transition-all hover:border-opacity-60" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
                <span className="text-lg font-semibold" style={{ color: '#EAF0F7' }}>
                  Read the Full 7,000-Word Interview Transcript
                </span>
                <ChevronDown 
                  className={`w-5 h-5 transition-transform duration-200 ${isTranscriptOpen ? 'rotate-180' : ''}`}
                  style={{ color: '#00F0FF' }}
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-4 p-6 rounded-xl border" style={{ backgroundColor: '#161616', borderColor: '#1E2732' }}>
                  <div className="prose prose-lg max-w-none space-y-6" style={{ color: '#A7B1C2' }}>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H1: SaaS AI Mastery: How I Scaled to $45k MRR Without Writing a Single Line of Code</strong>
                    </p>
                    <p>
                      I've spent 15 years at the intersection of growth systems and rapid validation. In that time, I've helped bring over 4,500 products to market and raised more than $504 million in crowdfunding. When people ask me what the secret is, they expect a complex answer about algorithms or secret ad hacks.
                    </p>
                    <p>
                      The truth is much simpler: I don't guess. In 2026, "vibe-coding" and AI make it possible to build a product in a weekend. But building isn't the challenge. The challenge is validating the market before you burn your capital. When I built Meet Oscar, my AI email assistant, I didn't start with a dev team or a venture round. I started with a $5,000 budget and a refusal to build anything until the market proved it wanted it.
                    </p>
                    <p>
                      Here is the exact framework I used to scale Meet Oscar to $45,000 in Monthly Recurring Revenue (MRR) in just 60 days.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: The Trap: Founder's Expansion Disorder</strong>
                    </p>
                    <p>
                      Most founders suffer from what I call "Founder's Expansion Disorder." They spend weeks fine-tuning a logo, finding the perfect brand colors, and debating features that don't exist yet.
                    </p>
                    <p>
                      When I started Meet Oscar, my logo took five minutes in PowerPoint. I took a print screen and threw it on a page. Why? Because a logo doesn't validate a business.
                    </p>
                    <p>
                      If you're spending more than a few hours on your "brand" before you have a single signup, you're playing house. You're avoiding the scary part: finding out if people actually care about your solution.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: The Validation Funnel: Why Interest is a Lie</strong>
                    </p>
                    <p>
                      The biggest mistake founders make is asking friends and family for feedback. They'll tell you "it's a great idea" because they like you. That is not validation; that is a polite conversation.
                    </p>
                    <p>
                      For Meet Oscar, we didn't build an MVP first. We built a Validation Funnel.
                    </p>
                    <p>
                      The Landing Page: A simple one-pager that clearly explained the pain point (email overload).
                    </p>
                    <p>
                      The Waiting List: We invited people to sign up for early access. This proved interest, but interest is still a "soft" signal.
                    </p>
                    <p>
                      The Prepayment (The Truth Anchor): This is the key. When someone signed up, they were placed at the back of the line (e.g., number 1,000). We offered them a deal: "Pay $5 now to jump the queue." If you put $5 down, you moved into the first 100 users. That $5 deposit is the difference between a "fan" and a "customer." When people are willing to open their wallets—even for a small amount—before the product is even live, you have found a real problem.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: Testing 15 Niches with 200 Landing Pages</strong>
                    </p>
                    <p>
                      We didn't just throw spaghetti at the wall. We used tools like Lovable to create over 200 variations of our landing pages. We targeted 15 distinct Ideal Customer Profiles (ICPs), from lawyers and insurance agents to support teams and B2C Gmail users.
                    </p>
                    <p>
                      Each page was precisely tailored. If we were talking to lawyers, we used legal-specific imagery and language. We used Meta Ads for this initial phase because the cost per lead (CPL) was significantly lower than Google Ads.
                    </p>
                    <p>
                      We monitored which ICPs had the highest prepayment rates. Surprisingly, we found that B2C users were desperate for email help, while the "support agent" market we initially favored had a lead time that was too long for a lean startup. We followed the data, not our assumptions.
                    </p>
                    <p>
                      Caption: On-set in Lisbon: Discussing why "Vibe-Coding" requires a disciplined validation framework to succeed.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: Vibe-Coding: The Weekend MVP</strong>
                    </p>
                    <p>
                      I am not a developer. I have zero coding experience. But in 2026, that isn't a barrier. I built the first version of Meet Oscar over a single weekend using Lovable.
                    </p>
                    <p>
                      I didn't worry about perfect architecture. I prompted the front end, connected it to the ChatGPT API, and launched. It was "vibe-coded"—held together by API keys and optimism—but it worked. It solved the core problem: drafting replies in my voice.
                    </p>
                    <p>
                      The first MVP didn't have WhatsApp or Instagram integrations, even though our "ego" told us we needed them. We focused on one thing: the quality of the email reply.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: Scaling the Engine to $45k MRR</strong>
                    </p>
                    <p>
                      Once the MVP was live and the waitlist was converting, we moved into the "Growth Engine" phase.
                    </p>
                    <p>
                      Reinvest Everything: Every dollar that came in from subscriptions went straight back into Meta and Google Ads. We weren't looking to take a salary; we were looking to own the market.
                    </p>
                    <p>
                      Reddit Marketing: We didn't just spam links. We engaged. We found people complaining about "task switching" and email fatigue. We provided value first, then mentioned Meet Oscar as the solution.
                    </p>
                    <p>
                      The Viral Loop: We gave users free months of access for every successful referral they brought in. This turned our early adopters into our sales force.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H2: When to Fire Yourself: Hiring A-Players</strong>
                    </p>
                    <p>
                      As the MRR grew, the "vibe-code" started to break. We needed security (CASA 2 approval for Google) and a custom Language Learning Model (LLM) to ensure we weren't just a wrapper on top of OpenAI.
                    </p>
                    <p>
                      This is where many founders fail: they try to stay the employee of their own company. I realized early that I needed a technical co-founder who was better at AI than I was. I stopped touching the code and started focusing on leadership.
                    </p>
                    <p>
                      My rule for 2026: Hire A-players before you pay yourself a massive salary. If you hire someone who is better at their job than you are, your ego might take a hit, but your bank account will thank you.
                    </p>
                    <p>
                      <strong style={{ color: '#EAF0F7' }}>H3: Final Advice for 2026 Founders</strong>
                    </p>
                    <p>
                      If you're sitting on a SaaS idea, stop fine-tuning your logo.
                    </p>
                    <p>
                      Build a landing page today.
                    </p>
                    <p>
                      Run $50 of ads.
                    </p>
                    <p>
                      Ask for a $5 deposit.
                    </p>
                    <p>
                      If nobody pays, you don't have a business; you have a hobby. If they do pay, you have the foundation of a $45k/month engine.
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12" style={{ color: '#EAF0F7' }}>
            SaaS AI Launch & Validation: Expert Q&A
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
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0D0D0D' }}>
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

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const BlogPostRedditPlaybook = () => {
  useEffect(() => {
    // SEO Meta Tags
    document.title = "How We Used a $2,000 Tool and Only Reddit Comments to Generate $32,605/Month - Giovanni Brees";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Our complete 5-step Reddit marketing playbook that generated $32,605/month from a $2,000 AI tool investment. Learn the exact strategy we used to find high-intent threads, avoid bans, and scale fast.');
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'Reddit marketing, Reddit strategy, organic growth, AI tools, marketing playbook, content marketing, social media marketing, Giovanni Brees');
    }

    // Canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://giovannibrees.com/blog/reddit-playbook-32k-month');
    }

    // Open Graph Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'How We Used Reddit Comments to Generate $32,605/Month (5-Step Playbook)');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Our complete Reddit marketing playbook that generated $32,605/month from strategic commenting. Learn the exact 5-step system we used.');

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', 'https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png');

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', 'https://giovannibrees.com/blog/reddit-playbook-32k-month');

    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement('meta');
      ogType.setAttribute('property', 'og:type');
      document.head.appendChild(ogType);
    }
    ogType.setAttribute('content', 'article');

    // Twitter Card Tags
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement('meta');
      twitterCard.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute('content', 'summary_large_image');

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement('meta');
      twitterTitle.setAttribute('name', 'twitter:title');
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute('content', 'How We Generated $32,605/Month Using Only Reddit Comments');

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement('meta');
      twitterDescription.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute('content', 'Our complete Reddit marketing playbook that generated $32,605/month from strategic commenting. Learn the exact 5-step system.');

    let twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImage) {
      twitterImage = document.createElement('meta');
      twitterImage.setAttribute('name', 'twitter:image');
      document.head.appendChild(twitterImage);
    }
    twitterImage.setAttribute('content', 'https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png');

    // Favicon
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.setAttribute('rel', 'icon');
      document.head.appendChild(favicon);
    }
    favicon.setAttribute('href', '/lovable-uploads/b1a5eac0-185d-45fc-9739-28b7b67ba00b.png');

    // JSON-LD Structured Data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "How We Used a $2,000 Tool and Only Reddit Comments to Generate $32,605/Month (Our Simple 5-Step Playbook)",
      "description": "Our complete Reddit marketing playbook that generated $32,605/month from strategic commenting. Learn the exact 5-step system we used.",
      "author": {
        "@type": "Person",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "logo": {
          "@type": "ImageObject",
          "url": "https://giovannibrees.com/lovable-uploads/b1a5eac0-185d-45fc-9739-28b7b67ba00b.png"
        }
      },
      "datePublished": "2024-09-24T00:00:00Z",
      "dateModified": "2024-09-24T00:00:00Z",
      "image": "https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png",
      "url": "https://giovannibrees.com/blog/reddit-playbook-32k-month",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://giovannibrees.com/blog/reddit-playbook-32k-month"
      }
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);

    // Cleanup function
    return () => {
      document.title = "Giovanni Brees - Entrepreneur & Business Growth Expert";
      if (metaDescription) {
        metaDescription.setAttribute('content', 'Entrepreneur Giovanni Brees shares insights on business growth, marketing strategies, and entrepreneurial success. Learn from real experiences building and scaling companies.');
      }
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        {/* Hero Section */}
        <section className="relative py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-8">
              <Badge variant="secondary" className="mb-4">
                Marketing Strategy
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent leading-tight">
                How We Used a $2,000 Tool and Only Reddit Comments to Generate $32,605/Month
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Our Simple 5-Step Playbook
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Marketing Strategy
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  By Giovanni Brees
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  September 24, 2024
                </span>
              </div>
            </div>
          </div>
        </section>

        <Separator className="max-w-6xl mx-auto" />

        {/* Article Content */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg md:prose-xl max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed">
            
            <p className="text-lg leading-relaxed text-muted-foreground mb-8">
              Most founders are making a massive mistake: they're ignoring Reddit.
            </p>

            <p>
              I get it. It seems too complicated, too risky, too… "Reddit."
            </p>

            <p>
              But here's the truth: Reddit's visibility has exploded. Google traffic to the platform has soared from about 60 million per month to over 800 million per month. It's now a major source of organic traffic and high-intent buyers, yet almost no one is using it the right way.
            </p>

            <p>
              That's why it's a goldmine for those of us who know the secret.
            </p>

            <p>
              We've been quietly using Reddit to test new ideas, grow our tools, and generate consistent sales—all without running a single ad. Want our best proof?
            </p>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-8 my-12">
              <p className="text-lg font-semibold mb-4">
                We took a simple AI headshot generator we acquired for $2,000, never touched paid advertising, and relied only on a specific strategy for posting strategic, helpful comments.
              </p>
              <p className="text-xl font-bold text-primary">
                The result? It now pulls in $32,605 per month purely from that strategy.
              </p>
            </div>

            <p>
              Here is the exact, step-by-step playbook we used.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Step 1: Target High-Intent Reddit Threads That Already Rank on Google
            </h2>

            <p>
              We don't waste time spamming random subreddits or hoping for a lucky break. That's for amateurs.
            </p>

            <p>
              Our goal is to find threads that are already attracting buyers. We find threads that rank on Google for commercial keywords like:
            </p>

            <ul className="my-8 space-y-2">
              <li>"Best AI headshot generator"</li>
              <li>"[competitor] alternatives Reddit"</li>
              <li>"headshotpro review"</li>
            </ul>

            <p>
              These threads guarantee a constant stream of buyers, not just tire-kicking browsers.
            </p>

            <h3 className="text-2xl font-semibold mt-12 mb-6">How to Find These Threads (Our Tools)</h3>

            <ul className="space-y-4">
              <li><strong>Ahrefs (or SEMrush):</strong> Search your target keywords and use the URL filter to only show results from reddit.com.</li>
              <li><strong>Google (Free Method):</strong> Search your keyword with the site: operator: "best AI headshot generator site:reddit.com"</li>
            </ul>

            <div className="bg-muted/50 border rounded-lg p-6 my-8">
              <h4 className="font-semibold mb-4">Every thread we post on must meet these three critical rules:</h4>
              <ol className="space-y-2">
                <li>1. It is actively ranking on Google for a buyer keyword.</li>
                <li>2. People are explicitly asking for product recommendations or alternatives.</li>
                <li>3. It's already receiving organic traffic.</li>
              </ol>
            </div>

            <p>
              This ensures our single comment keeps working for months—or even years—after we post it.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Step 2: Avoid Bans with Aged, High-Karma Accounts
            </h2>

            <p>
              Reddit's systems are designed to weed out lazy marketers. If you try to promote a product with a new account, you will get removed, shadowbanned, or worse.
            </p>

            <p>
              Don't be lazy. This is a system that needs structure:
            </p>

            <ul className="space-y-4 my-8">
              <li><strong>We Buy Aged Accounts:</strong> We purchase existing, high-karma Reddit accounts with a clean history. This is the cost of entry for serious Reddit marketing.</li>
              <li><strong>Keep Them Active:</strong> We use virtual assistants (VAs) and simple backend operations to keep these accounts active, posting genuinely helpful content in unrelated subreddits so they stay in good standing.</li>
            </ul>

            <p>
              No, we don't use bots. We use discipline and structure to operate like real users.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Step 3: Write Comments That Don't Feel Like Ads (The Golden Rule)
            </h2>

            <p>
              This is where 99% of businesses fail. They pitch. They drop a link. They use corporate language. Don't do this.
            </p>

            <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-8 my-12">
              <p className="text-lg font-semibold text-center">
                The Golden Rule of Reddit Marketing is simple: Don't pitch. Just genuinely recommend.
              </p>
            </div>

            <h3 className="text-2xl font-semibold mt-12 mb-6">Our Winning Framework</h3>

            <ul className="space-y-4">
              <li><strong>Be Human:</strong> Write like a real founder or customer, sharing a genuine experience or insight.</li>
              <li><strong>No AI Fluff:</strong> NEVER use generic, AI-generated content. Redditors can spot it instantly.</li>
              <li><strong>Offer Alternatives:</strong> Mention your tool alongside one or two other well-known options. This instantly builds credibility and makes your comment look unbiased.</li>
              <li><strong>No Direct CTA:</strong> Don't include a link or a call to action. Make it easy for people to Google your brand name on their own.</li>
            </ul>

            <div className="bg-muted/50 border rounded-lg p-6 my-8">
              <h4 className="font-semibold mb-4">Example of a High-Converting Comment:</h4>
              <p className="italic">
                "I tried [Competitor A] and [Competitor B], but I ended up sticking with [Our Tool]—it felt way simpler and had better quality for the price point I needed. It depends what your goal is though."
              </p>
            </div>

            <p>
              That's it. It's helpful. It's discoverable. It works.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Step 4: Rank Your Comment with a Slow-Burn Upvote Strategy
            </h2>

            <p>
              If your comment is stuck at the bottom of the thread, you won't convert anyone. You need to be visible.
            </p>

            <p>
              We avoid sudden, unnatural spikes in upvotes because the system catches those instantly. Slow and natural wins on Reddit.
            </p>

            <h3 className="text-2xl font-semibold mt-12 mb-6">Our Upvote Playbook</h3>

            <ol className="space-y-4">
              <li><strong>Post:</strong> Drop your genuine, helpful comment.</li>
              <li><strong>Wait:</strong> Wait 2 to 3 days to see how it performs organically.</li>
              <li><strong>Boost:</strong> Slowly and naturally start adding 1–2 upvotes per day, spaced out with real human activity.</li>
              <li><strong>Monitor:</strong> Keep an eye on its position and only boost as needed to keep it near the top.</li>
            </ol>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Step 5: Track the Winners and Scale What Works Fast
            </h2>

            <p>
              We don't guess. Every single action is tracked so we can double down on success.
            </p>

            <h3 className="text-2xl font-semibold mt-12 mb-6">What We Track:</h3>

            <ul className="space-y-2">
              <li>Clicks from specific Reddit threads (using UTM parameters).</li>
              <li>Brand name mentions and surges in "Direct" traffic on Google Analytics.</li>
              <li>Comment survival rate (we aim for under 5% removals).</li>
              <li>Upvote position and conversion rate of the post.</li>
            </ul>

            <p>
              This lets us immediately ignore low-performing threads and invest our time into the ones that are already sending daily traffic and sales.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              8-Week Results from This Simple Playbook
            </h2>

            <p>
              This strategy isn't about waiting months for SEO to kick in. The results are immediate.
            </p>

            <div className="overflow-x-auto my-12">
              <table className="w-full border-collapse border border-border rounded-lg">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="border border-border p-4 text-left font-semibold">Metric</th>
                    <th className="border border-border p-4 text-left font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border p-4">Qualified Website Visits</td>
                    <td className="border border-border p-4 font-semibold">17,832</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="border border-border p-4">Monthly Revenue</td>
                    <td className="border border-border p-4 font-semibold text-primary">$32,605/month</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-4">Conversion Rate</td>
                    <td className="border border-border p-4 font-semibold">4–5%</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="border border-border p-4">Current Performance</td>
                    <td className="border border-border p-4 font-semibold">Multiple threads still sending daily traffic and sales</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Reddit isn't magic. It just requires an effort and discipline most marketers won't bother with. Which, ironically, is exactly why it works so well.
            </p>

            <h2 className="text-3xl font-bold mt-16 mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              TL;DR: The Reddit Growth Playbook for Founders
            </h2>

            <ol className="space-y-4 text-lg">
              <li>Use Google or Ahrefs to find high-intent threads that are already ranking for commercial terms.</li>
              <li>Post genuinely helpful, no-pitch comments using aged, high-karma accounts.</li>
              <li>Wait a few days, then implement a slow, steady upvote strategy to boost ranking.</li>
              <li>Track everything—clicks, mentions, and removals—to know exactly what's working.</li>
              <li>Scale fast on the top-performing threads.</li>
            </ol>

            <div className="border-t border-border pt-12 mt-16">
              <div className="flex items-center space-x-4">
                <img 
                  src="/lovable-uploads/b1a5eac0-185d-45fc-9739-28b7b67ba00b.png" 
                  alt="Giovanni Brees" 
                  className="w-16 h-16 rounded-full object-cover object-top"
                />
                <div>
                  <p className="font-semibold text-lg">— Giovanni</p>
                  <p className="text-muted-foreground">Entrepreneur & Growth Expert</p>
                </div>
              </div>
            </div>

          </div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default BlogPostRedditPlaybook;
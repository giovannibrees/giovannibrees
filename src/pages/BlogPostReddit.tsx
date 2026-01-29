import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, User } from "lucide-react";

const BlogPostReddit = () => {
  useEffect(() => {
    // Title
    document.title = "How We Made $32,605/Month Using Only Reddit Comments | Giovanni Brees";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', 'A Reddit comment marketing case study: how we found high-intent threads, wrote helpful replies, tracked winners, and turned it into $32,605/month without paid ads.');
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    // Meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    metaKeywords.setAttribute('content', 'Reddit marketing, comment marketing, go-to-market, AI tools, growth strategy, Giovanni Brees');
    if (!document.querySelector('meta[name="keywords"]')) {
      document.head.appendChild(metaKeywords);
    }

    // Canonical URL
    const canonicalUrl = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonicalUrl.setAttribute('rel', 'canonical');
    canonicalUrl.setAttribute('href', 'https://giovannibrees.com/blog/reddit-strategy-32k-month');
    if (!document.querySelector('link[rel="canonical"]')) {
      document.head.appendChild(canonicalUrl);
    }

    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', 'How We Made $32,605/Month Using Only Reddit Comments | Giovanni Brees');
    if (!document.querySelector('meta[property="og:title"]')) {
      document.head.appendChild(ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    ogDescription.setAttribute('content', 'A Reddit comment marketing case study: how we found high-intent threads, wrote helpful replies, tracked winners, and turned it into $32,605/month without paid ads.');
    if (!document.querySelector('meta[property="og:description"]')) {
      document.head.appendChild(ogDescription);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', 'https://giovannibrees.com/blog/reddit-strategy-32k-month');
    if (!document.querySelector('meta[property="og:url"]')) {
      document.head.appendChild(ogUrl);
    }

    const ogType = document.querySelector('meta[property="og:type"]') || document.createElement('meta');
    ogType.setAttribute('property', 'og:type');
    ogType.setAttribute('content', 'article');
    if (!document.querySelector('meta[property="og:type"]')) {
      document.head.appendChild(ogType);
    }

    const ogSiteName = document.querySelector('meta[property="og:site_name"]') || document.createElement('meta');
    ogSiteName.setAttribute('property', 'og:site_name');
    ogSiteName.setAttribute('content', 'Giovanni Brees');
    if (!document.querySelector('meta[property="og:site_name"]')) {
      document.head.appendChild(ogSiteName);
    }

    const ogImage = document.querySelector('meta[property="og:image"]') || document.createElement('meta');
    ogImage.setAttribute('property', 'og:image');
    ogImage.setAttribute('content', 'https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png');
    if (!document.querySelector('meta[property="og:image"]')) {
      document.head.appendChild(ogImage);
    }

    // Twitter Card tags
    const twitterCard = document.querySelector('meta[name="twitter:card"]') || document.createElement('meta');
    twitterCard.setAttribute('name', 'twitter:card');
    twitterCard.setAttribute('content', 'summary_large_image');
    if (!document.querySelector('meta[name="twitter:card"]')) {
      document.head.appendChild(twitterCard);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]') || document.createElement('meta');
    twitterTitle.setAttribute('name', 'twitter:title');
    twitterTitle.setAttribute('content', 'How We Made $32,605/Month Using Only Reddit Comments | Giovanni Brees');
    if (!document.querySelector('meta[name="twitter:title"]')) {
      document.head.appendChild(twitterTitle);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta');
    twitterDescription.setAttribute('name', 'twitter:description');
    twitterDescription.setAttribute('content', 'A Reddit comment marketing case study: how we found high-intent threads, wrote helpful replies, tracked winners, and turned it into $32,605/month without paid ads.');
    if (!document.querySelector('meta[name="twitter:description"]')) {
      document.head.appendChild(twitterDescription);
    }

    const twitterImage = document.querySelector('meta[name="twitter:image"]') || document.createElement('meta');
    twitterImage.setAttribute('name', 'twitter:image');
    twitterImage.setAttribute('content', 'https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png');
    if (!document.querySelector('meta[name="twitter:image"]')) {
      document.head.appendChild(twitterImage);
    }

    // JSON-LD BlogPosting schema
    const blogPostingSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": "https://giovannibrees.com/blog/reddit-strategy-32k-month#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://giovannibrees.com/blog/reddit-strategy-32k-month"
      },
      "headline": "How We Made $32,605/Month with a $3.5K Tool, Using Only Reddit Comments",
      "description": "A Reddit comment marketing case study: how we found high-intent threads, wrote helpful replies, tracked winners, and turned it into $32,605/month without paid ads.",
      "datePublished": "2025-09-05",
      "dateModified": "2025-09-05",
      "author": {
        "@type": "Person",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png"
        }
      },
      "image": [
        "https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png"
      ],
      "inLanguage": "en",
      "articleSection": "Marketing Strategy",
      "keywords": [
        "Reddit marketing",
        "comment marketing",
        "go-to-market",
        "AI tools",
        "growth strategy"
      ]
    };

    // JSON-LD BreadcrumbList schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://giovannibrees.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://giovannibrees.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "How We Made $32,605/Month Using Only Reddit Comments", "item": "https://giovannibrees.com/blog/reddit-strategy-32k-month" }
      ]
    };

    // Remove existing JSON-LD scripts and add new ones
    const existingJsonLd = document.querySelectorAll('script[type="application/ld+json"]');
    existingJsonLd.forEach(script => script.remove());

    const blogPostingScript = document.createElement('script');
    blogPostingScript.setAttribute('type', 'application/ld+json');
    blogPostingScript.textContent = JSON.stringify(blogPostingSchema);
    document.head.appendChild(blogPostingScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.setAttribute('type', 'application/ld+json');
    breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(breadcrumbScript);

    // Cleanup function
    return () => {
      document.title = "Giovanni Brees - Product Strategist";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', 'Founder and product strategist focused on high-signal validation and growth systems.');
    };
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden pt-16">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-8 text-muted">
            <Badge variant="secondary" className="bg-accent/10 text-accent">
              Marketing Strategy
            </Badge>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Giovanni Brees</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>September 5, 2025</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            How We Made $32,605/Month with a $3.5K Tool, Using Only Reddit Comments
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-12">
            Most founders ignore Reddit. Too complicated. Too risky. Too… "Reddit." But over the last two years, Reddit's visibility has exploded.
          </p>

          <Separator className="mb-12" />

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <div className="space-y-8 text-lg leading-relaxed">
              <p>
                Google traffic jumped from 60M/month to over 800M/month. And almost no one is using it the right way.
              </p>

              <p className="text-xl font-medium text-foreground">
                That's why it's still a goldmine.
              </p>

              <p>
                We've been using Reddit to grow tools, test ideas, and generate sales—without running ads. One of our best examples?
              </p>

              <p>
                <strong>A simple AI profile generator we acquired for $2K or Meet Oscar, The AI Agent for High-Stakes Communication.</strong>
              </p>

              <p>
                We never touched paid ads. Just Reddit.<br />
                Now it pulls in $32,605/month, purely from strategic, helpful comments.
              </p>

              <p className="text-xl font-medium text-foreground">
                Here's the exact playbook we used, step by step.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">Step 1: Target high-intent threads (don't post blindly)</h2>
              
              <p>
                We don't spam subreddits or hope for karma.
              </p>

              <p>
                Instead, we find threads that are already ranking on Google for search terms like:
              </p>

              <div className="bg-gradient-to-r from-accent/5 to-secondary/5 p-6 rounded-lg border border-accent/20 my-8">
                <ul className="space-y-2 text-foreground">
                  <li>"Best AI headshot generator"</li>
                  <li>"headshotpro alternatives"</li>
                  <li>"[competitor] review Reddit"</li>
                </ul>
              </div>

              <p>
                These threads get a constant stream of buyers, not browsers.
              </p>

              <p><strong>Tools we use:</strong></p>
              <ul className="space-y-2 ml-6">
                <li><strong>Ahrefs:</strong> Search keywords like "best AI headshot generator" and filter for Reddit URLs.</li>
                <li><strong>Google (free):</strong> Search "best AI headshot generator site:reddit.com"</li>
              </ul>

              <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-8 rounded-lg border border-primary/20 my-12">
                <h3 className="text-xl font-bold mb-4 text-foreground">Every thread we post in meets 3 rules:</h3>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Actively ranking on Google
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    People are asking for suggestions
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Already getting traffic
                  </li>
                </ul>
                <p className="mt-6 text-lg font-medium">That means our comments keep working for months, even years.</p>
              </div>

              <h2 className="text-3xl font-bold mb-4 text-foreground">Step 2: Stay alive on Reddit (or your comments won't last)</h2>

              <p>
                Reddit doesn't hate marketing. It hates lazy marketing.
              </p>

              <p>
                If you show up with a brand new account, drop a "recommendation," and disappear, you'll get removed. Sometimes instantly.
              </p>

              <p className="text-xl font-medium text-foreground">
                So we do the boring stuff most people won't:
              </p>

              <div className="bg-gradient-to-r from-accent/5 to-secondary/5 p-6 rounded-lg border border-accent/20 my-8">
                <ul className="space-y-2 text-foreground">
                  <li>• Use real operator accounts with real history</li>
                  <li>• Participate in the subreddit before we ever mention anything</li>
                  <li>• Match the culture (tone, formatting, level of detail)</li>
                  <li>• Avoid links unless the thread explicitly asks for them</li>
                  <li>• If we mention a tool, we mention it like a human would, not like a landing page</li>
                </ul>
              </div>

              <p>
                The goal is simple: comments that survive, rank, and keep sending traffic without creating moderator problems.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">Step 3: Write comments that don't feel like ads</h2>

              <p className="text-xl font-medium text-foreground">
                This is where 99% of people fail.
              </p>

              <p>
                <strong>The golden rule: don't pitch. Just recommend.</strong>
              </p>

              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-8 rounded-lg border border-secondary/20 my-12">
                <h3 className="text-xl font-bold mb-6 text-foreground">Our framework:</h3>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Talk like a real human
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Share genuine experience or insight
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Never use AI-generated fluff
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Mention your tool alongside 1–2 other well-known options
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Make it easy for people to Google your brand
                  </li>
                </ul>
              </div>

              <p><strong>Example:</strong></p>
              <div className="bg-muted/30 p-6 rounded-lg border my-6">
                <p className="italic text-foreground">
                  "Tried [Tool A] and [Tool B], but ended up sticking with [Our Tool]. Felt way simpler for what I needed. Depends what you're looking for though."
                </p>
              </div>

              <p>
                That's it. No hype. No CTA. Just helpful, discoverable content.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">Step 4: Make the comment win on merit (not tricks)</h2>

              <p>
                If your comment sits at the bottom, it won't convert. Period.
              </p>

              <p className="text-xl font-medium text-foreground">
                So we write to earn top placement naturally:
              </p>

              <div className="bg-gradient-to-r from-accent/5 to-secondary/5 p-8 rounded-lg border border-accent/20 my-12">
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    We answer the question directly in the first line
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    We add a specific insight others won't (tradeoffs, pitfalls, what to avoid)
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    We keep it short, human, and useful
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    We come back later to reply to follow-up questions (this is what gets upvotes)
                  </li>
                </ul>
              </div>

              <p>
                When a comment is genuinely helpful, it rises. And once it's near the top on a thread that ranks on Google, it becomes an asset.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">Step 5: Track the winners and scale what works</h2>

              <p>
                We don't guess. We track:
              </p>

              <ul className="space-y-2 ml-6">
                <li>Clicks from Reddit threads</li>
                <li>Brand name mentions on Google</li>
                <li>Comment survival rate (we keep it under 5% removals)</li>
                <li>Upvote position and performance</li>
              </ul>

              <p>
                That lets us double down on threads that work—and ignore the rest.
              </p>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg border border-accent/20 my-12">
                <h2 className="text-2xl font-bold mb-6 text-foreground">8-week results from this playbook</h2>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    17,832 highly qualified website visits
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    $32,605/month in revenue
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    4–5% conversion rate
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Multiple Reddit threads still sending daily traffic and sales
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Results kicked in immediately (no waiting months like SEO)
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-8 rounded-lg border border-secondary/20 my-12">
                <h2 className="text-xl font-bold mb-6 text-foreground">TL;DR: Reddit growth playbook</h2>
                <ol className="space-y-3 text-foreground list-decimal ml-6">
                  <li>Use Google or Ahrefs to find high-intent Reddit threads</li>
                  <li>Post genuinely helpful, no-pitch comments using aged, karma-rich accounts</li>
                  <li>Wait 2–3 days, then add slow, steady upvotes</li>
                  <li>Track everything: clicks, mentions, upvotes, removals</li>
                  <li>Double down on what works</li>
                </ol>
              </div>

              <p className="text-xl font-medium">
                Reddit isn't magic.<br />
                It just rewards effort most marketers won't put in.
              </p>

              <p className="text-xl font-medium">
                Which is exactly why it works.
              </p>

              <div className="text-right mt-12">
                <p className="text-2xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  — Giovanni
                </p>
              </div>

              {/* Author Box */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg border border-accent/20 mt-16">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <img 
                      src="/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png" 
                      alt="Giovanni Brees"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">About Giovanni Brees</h3>
                    <p className="text-muted">Founder | Launch strategy | AI automation</p>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">
                  Giovanni Brees is a founder and product strategist focused on product launches and AI automation. He builds high-signal validation and go-to-market systems that help teams move faster, reduce guesswork, and scale execution. He's helped businesses generate millions in revenue through platforms like Reddit, crowdfunding, and AI-powered tools.
                  <a href="/" className="text-accent hover:underline ml-1">Learn more at giovannibrees.com.</a>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogPostReddit;
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Calendar, User } from "lucide-react";

const BlogPost = () => {
  useEffect(() => {
    // Set meta tags for SEO
    document.title = "I Lost Everything. Twice. Here's How I Rebuilt It All – Giovanni Brees";
    
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', 'From rock bottom in a Rio favela to leading 5 companies. Learn how Giovanni Brees rebuilt, raised $500M+, and created real results—no fluff.');
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    // Add meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    metaKeywords.setAttribute('content', 'Giovanni Brees, entrepreneur story, lost everything, rebuilt business, marketing strategy, AI businesses, crowdfunding expert, Meet Oscar, Veyra, BYC Group, Cafe Lucetti');
    if (!document.querySelector('meta[name="keywords"]')) {
      document.head.appendChild(metaKeywords);
    }

    const canonicalUrl = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonicalUrl.setAttribute('rel', 'canonical');
    canonicalUrl.setAttribute('href', 'https://www.giovannibrees.com/blog/giovanni-brees-lost-everything-twice');
    if (!document.querySelector('link[rel="canonical"]')) {
      document.head.appendChild(canonicalUrl);
    }

    // Set Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', 'I Lost Everything. Twice. Here\'s How I Rebuilt It All – Giovanni Brees');
    if (!document.querySelector('meta[property="og:title"]')) {
      document.head.appendChild(ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    ogDescription.setAttribute('content', 'From rock bottom in a Rio favela to leading 5 companies. Learn how Giovanni Brees rebuilt, raised $500M+, and created real results—no fluff.');
    if (!document.querySelector('meta[property="og:description"]')) {
      document.head.appendChild(ogDescription);
    }

    // Add Open Graph image and URL
    const ogImage = document.querySelector('meta[property="og:image"]') || document.createElement('meta');
    ogImage.setAttribute('property', 'og:image');
    ogImage.setAttribute('content', 'https://www.giovannibrees.com/preview.jpg');
    if (!document.querySelector('meta[property="og:image"]')) {
      document.head.appendChild(ogImage);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', 'https://www.giovannibrees.com/blog/giovanni-brees-lost-everything-twice');
    if (!document.querySelector('meta[property="og:url"]')) {
      document.head.appendChild(ogUrl);
    }

    // Add Twitter Card meta tags
    const twitterCard = document.querySelector('meta[name="twitter:card"]') || document.createElement('meta');
    twitterCard.setAttribute('name', 'twitter:card');
    twitterCard.setAttribute('content', 'summary_large_image');
    if (!document.querySelector('meta[name="twitter:card"]')) {
      document.head.appendChild(twitterCard);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]') || document.createElement('meta');
    twitterTitle.setAttribute('name', 'twitter:title');
    twitterTitle.setAttribute('content', 'I Lost Everything. Twice. Here\'s How I Rebuilt It All – Giovanni Brees');
    if (!document.querySelector('meta[name="twitter:title"]')) {
      document.head.appendChild(twitterTitle);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta');
    twitterDescription.setAttribute('name', 'twitter:description');
    twitterDescription.setAttribute('content', 'From rock bottom to running 5 companies. No fluff. Real growth. Real lessons.');
    if (!document.querySelector('meta[name="twitter:description"]')) {
      document.head.appendChild(twitterDescription);
    }

    const twitterImage = document.querySelector('meta[name="twitter:image"]') || document.createElement('meta');
    twitterImage.setAttribute('name', 'twitter:image');
    twitterImage.setAttribute('content', 'https://www.giovannibrees.com/preview.jpg');
    if (!document.querySelector('meta[name="twitter:image"]')) {
      document.head.appendChild(twitterImage);
    }

    // Add favicon
    const favicon = document.querySelector('link[rel="icon"]') || document.createElement('link');
    favicon.setAttribute('rel', 'icon');
    favicon.setAttribute('href', 'https://www.giovannibrees.com/favicon.ico');
    if (!document.querySelector('link[rel="icon"]')) {
      document.head.appendChild(favicon);
    }

    const ogType = document.querySelector('meta[property="og:type"]') || document.createElement('meta');
    ogType.setAttribute('property', 'og:type');
    ogType.setAttribute('content', 'article');
    if (!document.querySelector('meta[property="og:type"]')) {
      document.head.appendChild(ogType);
    }

    // Add JSON-LD structured data
    const jsonLd = document.querySelector('script[type="application/ld+json"]') || document.createElement('script');
    jsonLd.setAttribute('type', 'application/ld+json');
    jsonLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "I Lost Everything. Twice. That's Why I Know How to Build for Real.",
      "description": "From rock bottom in Rio to founder of BYC Group, Giovanni Brees shares how he rebuilt and grew real companies using tested strategies.",
      "author": {
        "@type": "Person",
        "name": "Giovanni Brees"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.giovannibrees.com/logo.png"
        }
      },
      "datePublished": "2025-08-07",
      "url": "https://www.giovannibrees.com/blog/giovanni-brees-lost-everything-twice"
    });
    if (!document.querySelector('script[type="application/ld+json"]')) {
      document.head.appendChild(jsonLd);
    }

    // Cleanup function
    return () => {
      document.title = "Giovanni Brees - Digital Marketing & AI Expert";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', 'Digital Marketing & AI Expert helping businesses grow through innovative strategies and cutting-edge technology solutions.');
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
              Entrepreneurship
            </Badge>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Giovanni Brees</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>March 10, 2025</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            I Lost Everything. Twice. That's Why I Build for Real.
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-12">
            Most people tell their success story after they've won. I'm writing this because I didn't just lose once. I lost everything twice.
          </p>

          <Separator className="mb-12" />

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <div className="space-y-8 text-lg leading-relaxed">
              <p className="text-xl font-medium text-foreground">
                The second time was worse.
              </p>

              <p className="text-foreground">
                I ended up living in a favela in Rio. Not metaphorically. Literally. Waking up with a mix of panic and shame that most business books don't cover.
              </p>

              <p className="text-foreground">
                No capital. No co-founders. No safety net.
              </p>

              <p className="text-foreground">
                Just one question repeating in my head: <em>"Can I rebuild again?"</em>
              </p>

              <p className="text-xl font-medium text-foreground">
                I did.
              </p>

              <p className="text-foreground">
                Over the last 20+ years, I've worked at the intersection of launches and product strategy. I've helped raise $500M+ through crowdfunding and supported $1B+ in combined outcomes across e-commerce and SaaS.
              </p>

              <p className="text-foreground">
                This blog exists for one reason: to write down what actually works when you're building under pressure.
              </p>

              <p className="text-foreground">
                Not motivational quotes. Not "morning routines." Systems.
              </p>

              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-8 rounded-lg border border-secondary/20 my-12">
                <h2 className="text-xl font-bold mb-6 text-foreground">What you'll find here:</h2>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Validation methods that force truth (so you stop building on polite feedback)
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Launch playbooks that create momentum without burning months
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    Community growth that doesn't feel like marketing (Reddit included)
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">•</span>
                    AI automation that removes bottlenecks inside real businesses
                  </li>
                </ul>
              </div>

              <p className="text-foreground">
                I'll also write about failure. Not as a dramatic arc, but because that's where the useful rules get carved out.
              </p>

              <p className="text-foreground">
                If you've ever hit rock bottom, rebuilt from zero, or you're trying to grow something real without losing yourself in the process, you'll feel at home here.
              </p>

              <p className="text-lg text-foreground">
                See you in the next post.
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

export default BlogPost;
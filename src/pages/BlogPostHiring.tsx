import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, User } from "lucide-react";

const BlogPostHiring = () => {
  useEffect(() => {
    // Title
    document.title = "Why I Stopped Hiring Cheap | Giovanni Brees";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', 'A hard lesson in hiring: why "B players" secretly cost more, how A players change your company, and the framework I use to hire (and fire) now.');
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    // Meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    metaKeywords.setAttribute('content', 'hiring strategy, A players, B players, startup hiring, founder advice, team building, leadership, Giovanni Brees');
    if (!document.querySelector('meta[name="keywords"]')) {
      document.head.appendChild(metaKeywords);
    }

    // Canonical URL
    const canonicalUrl = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonicalUrl.setAttribute('rel', 'canonical');
    canonicalUrl.setAttribute('href', 'https://giovannibrees.com/blog/why-i-stopped-hiring-cheap');
    if (!document.querySelector('link[rel="canonical"]')) {
      document.head.appendChild(canonicalUrl);
    }

    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    ogTitle.setAttribute('content', 'Why I Stopped Hiring Cheap | Giovanni Brees');
    if (!document.querySelector('meta[property="og:title"]')) {
      document.head.appendChild(ogTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    ogDescription.setAttribute('content', 'A hard lesson in hiring: why "B players" secretly cost more, how A players change your company, and the framework I use to hire (and fire) now.');
    if (!document.querySelector('meta[property="og:description"]')) {
      document.head.appendChild(ogDescription);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', 'https://giovannibrees.com/blog/why-i-stopped-hiring-cheap');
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
    twitterTitle.setAttribute('content', 'Why I Stopped Hiring Cheap | Giovanni Brees');
    if (!document.querySelector('meta[name="twitter:title"]')) {
      document.head.appendChild(twitterTitle);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta');
    twitterDescription.setAttribute('name', 'twitter:description');
    twitterDescription.setAttribute('content', 'A hard lesson in hiring: why "B players" secretly cost more, how A players change your company, and the framework I use to hire (and fire) now.');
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
      "@id": "https://giovannibrees.com/blog/why-i-stopped-hiring-cheap#blogposting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://giovannibrees.com/blog/why-i-stopped-hiring-cheap"
      },
      "headline": "Why I Stopped Hiring Cheap",
      "description": "A hard lesson in hiring: why \"B players\" secretly cost more, how A players change your company, and the framework I use to hire (and fire) now.",
      "datePublished": "2025-01-29",
      "dateModified": "2025-01-29",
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
      "inLanguage": "en"
    };

    // JSON-LD BreadcrumbList schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://giovannibrees.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://giovannibrees.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Why I Stopped Hiring Cheap", "item": "https://giovannibrees.com/blog/why-i-stopped-hiring-cheap" }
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
              Leadership
            </Badge>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Giovanni Brees</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>January 29, 2025</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            Why I Stopped Hiring Cheap
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-12">
            For years, I made the same hiring mistake. I kept my costs low, even when I didn't have to. It nearly killed my growth.
          </p>

          <Separator className="mb-12" />

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <div className="space-y-8 text-lg leading-relaxed">
              <p>
                I'm going to share what changed, why it was hard, and what I learned about the difference between hiring people who can do the job and hiring people who transform it.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">The Budget Mindset Trap</h2>
              
              <p>
                When I started out, I was bootstrapping. Every dollar mattered. So I hired cheap.
              </p>

              <p>
                That made sense at the time. Limited resources meant limited options.
              </p>

              <p>
                But here's what happened: even after we became profitable, I kept that mindset. Revenue grew. Margins improved. I gave myself raises. I helped my team get better salaries.
              </p>

              <p>
                But I never upgraded who I hired.
              </p>

              <p>
                I'd look at two candidates. One cost more. One cost less. The cheaper one could do the job. So I'd hire them.
              </p>

              <p className="text-xl font-medium text-foreground">
                Every time.
              </p>

              <p>
                What I didn't realize was that "can do the job" and "will transform the job" are completely different things.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">The Cost of B Players</h2>

              <p>
                B players aren't bad employees. They show up. They complete tasks. They don't cause obvious problems.
              </p>

              <p>
                But they also don't solve problems you didn't know you had. They don't see opportunities you're missing. They don't raise the bar for everyone around them.
              </p>

              <p className="text-xl font-medium text-foreground">
                And they require more management.
              </p>

              <p>
                I found myself spending hours directing work that should have been self-directed. I became a task manager instead of a leader. I was so busy making sure things got done that I couldn't think about where we should go.
              </p>

              <p>
                I became an employee in my own company.
              </p>

              <p>
                The worst part? I kept people too long even when I knew they weren't right. I'd tell myself stories. Maybe they'll improve. Maybe I'm not providing enough support. Maybe it's unfair to let them go.
              </p>

              <div className="bg-gradient-to-r from-accent/5 to-secondary/5 p-6 rounded-lg border border-accent/20 my-8">
                <p className="text-foreground">
                  One person stayed for a year. Every single day, I was frustrated. Not because they were a bad person. Because the fit was wrong. And I knew it within weeks.
                </p>
                <p className="mt-4 text-foreground font-medium">
                  That's a year of drained energy. A year of suboptimal output. A year of avoiding a hard conversation that should have happened eleven months earlier.
                </p>
              </div>

              <h2 className="text-3xl font-bold mb-4 text-foreground">The A Player Shift</h2>

              <p>
                Eventually, I made a different choice. I hired someone significantly more expensive than my usual range.
              </p>

              <p className="text-xl font-medium text-foreground">
                And I got humbled.
              </p>

              <p>
                They were better than me at their job. Not a little better. Substantially better. They saw things I missed. They solved problems I didn't know existed. They made decisions I would have agonized over.
              </p>

              <p>
                My ego took a hit. Here's someone on my team who's clearly outperforming me in an area I thought I understood.
              </p>

              <p className="text-xl font-medium text-foreground">
                But the business took a leap.
              </p>

              <p>
                Suddenly I wasn't managing tasks. I was directing strategy. I wasn't in the weeds. I was deciding which fields to plant.
              </p>

              <p>
                That one hire changed my entire philosophy.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">The New Framework</h2>

              <p>
                Now I operate differently.
              </p>

              <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-8 rounded-lg border border-primary/20 my-12">
                <ul className="space-y-6 text-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-xl">1.</span>
                    <div>
                      <strong>I hire the A player before I pay myself extra.</strong> If there's money available for growth, it goes to bringing in someone excellent, not to my personal compensation. The compounding returns from a great hire beat any salary bump I could give myself.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-xl">2.</span>
                    <div>
                      <strong>I know what I'm good at, what I'm bad at, and what I'm good at but don't enjoy.</strong> For the last two categories, I hire people better than me. I stay away from those areas entirely.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-xl">3.</span>
                    <div>
                      <strong>I take time to hire but fire quickly.</strong> Rushing a hire to fill a gap is how you end up with the wrong person for a year. But keeping the wrong person hoping they'll change is equally destructive.
                    </div>
                  </li>
                </ul>
              </div>

              <p>
                If someone isn't working within the first few months, I have the conversation. Directly. Respectfully. But quickly.
              </p>

              <p>
                It's uncomfortable in the moment. It's a gift in the long run. For them, because they can find somewhere they're a better fit. For me, because I get my company back.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">What A Players Actually Cost</h2>

              <p>
                Here's the math that changed my mind.
              </p>

              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-8 rounded-lg border border-secondary/20 my-12">
                <p className="text-foreground mb-4">
                  A B player might cost $80,000. An A player might cost $150,000. The A player costs nearly double.
                </p>
                <p className="text-foreground mb-4">
                  But the B player requires two hours of my time daily in management and direction. Over a year, that's 500 hours. If my time is worth $200 an hour to the business, that's $100,000 in hidden cost.
                </p>
                <p className="text-foreground mb-4">
                  Now the B player costs $180,000. And they're still producing B-level output.
                </p>
                <p className="text-foreground font-medium">
                  The A player costs $150,000, requires almost no management, and produces output that might be worth three times what the B player delivers.
                </p>
              </div>

              <p className="text-xl font-medium text-foreground">
                The "cheap" hire was actually the expensive one.
              </p>

              <p>
                This doesn't mean you should overpay for everyone. It means you should calculate the true cost, including your time, your energy, the drag on the team, the opportunities missed because you were managing instead of leading.
              </p>

              <h2 className="text-3xl font-bold mb-4 text-foreground">The Hardest Part</h2>

              <p>
                Hiring A players requires ego sacrifice.
              </p>

              <p>
                You have to accept that people on your team will be better than you at things. You have to be okay with not being the smartest person in every room. You have to lead without needing to be the expert.
              </p>

              <p>
                For founders who built their companies on their own competence, this is genuinely difficult.
              </p>

              <p className="text-xl font-medium text-foreground">
                But it's the only way to scale.
              </p>

              <p>
                You can't grow a company while being the best at everything in it. At some point, your job becomes finding people better than you, pointing them in the right direction, and getting out of the way.
              </p>

              <Separator className="my-12" />

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg border border-accent/20 my-12">
                <p className="text-xl font-bold text-foreground mb-4">
                  Stop hiring cheap. Stop keeping people who aren't working. Stop letting your ego make your hiring decisions.
                </p>
                <p className="text-xl font-medium text-foreground mb-4">
                  Hire people who humble you. Then let them do their jobs.
                </p>
                <p className="text-xl text-foreground">
                  That's how you stop being an employee in your own company and start being the leader it needs.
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

export default BlogPostHiring;

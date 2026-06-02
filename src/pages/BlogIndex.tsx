import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    slug: "/blog/ai-becomes-useful-when-you-give-it-context",
    title: "AI Becomes Useful When You Give It Context",
    description: "I built a SaaS around Inbox Zero, then burned out on it. Here's what finally fixed the hum — and the three places every business owner should connect AI first.",
    date: "June 2, 2026",
    category: "AI & Operations"
  },
  {
    slug: "/blog/giovanni-brees-lost-everything-twice",
    title: "I Lost Everything Twice. Here's What I Learned.",
    description: "A raw look at the failures, lessons, and comebacks that shaped my approach to building products and companies.",
    date: "September 24, 2025",
    category: "Founder Story"
  },
  {
    slug: "/blog/reddit-strategy-32k-month",
    title: "How We Made $32,605/Month with a $3.5K Tool, Using Only Reddit Comments",
    description: "A Reddit comment marketing case study: how we found high-intent threads, wrote helpful replies, tracked winners, and turned it into $32,605/month without paid ads.",
    date: "September 5, 2025",
    category: "Marketing Strategy"
  },
  {
    slug: "/blog/why-i-stopped-hiring-cheap",
    title: "Why I Stopped Hiring Cheap",
    description: "The hidden costs of budget talent and why investing in A-players changed everything about how I build teams.",
    date: "January 29, 2025",
    category: "Team Building"
  }
];

const BlogIndex = () => {
  useEffect(() => {
    const baseUrl = "https://giovannibrees.com/blog";
    
    document.title = "Blog | Giovanni Brees";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Insights on SaaS validation, growth strategy, team building, and founder lessons from Giovanni Brees.');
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
      { property: 'og:title', content: 'Blog | Giovanni Brees' },
      { property: 'og:description', content: 'Insights on SaaS validation, growth strategy, team building, and founder lessons from Giovanni Brees.' },
      { property: 'og:url', content: baseUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Giovanni Brees' }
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

    return () => {
      document.title = "Giovanni Brees";
      if (metaDesc) {
        metaDesc.setAttribute('content', '');
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Blog
          </h1>
          <p className="text-lg text-muted-foreground mb-12">
            Insights on SaaS validation, growth strategy, team building, and founder lessons.
          </p>
          
          <div className="space-y-8">
            {[...blogPosts]
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((post) => (
                <article
                  key={post.slug}
                  className="group border border-white/10 rounded-xl p-6 hover:border-highlight/50 transition-colors"
                >
                  <Link to={post.slug} className="block">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-highlight/10 text-highlight">
                        {post.category}
                      </span>
                      <span className="text-sm text-muted-foreground">{post.date}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2 group-hover:text-highlight transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground mb-4">
                      {post.description}
                    </p>
                    <span className="inline-flex items-center text-highlight font-medium text-sm group-hover:gap-2 transition-all">
                      Read article <ArrowRight className="ml-1 w-4 h-4" />
                    </span>
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default BlogIndex;
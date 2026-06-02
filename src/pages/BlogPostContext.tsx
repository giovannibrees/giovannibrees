import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, User } from "lucide-react";
import heroImage from "@/assets/giovanni-ai-context.png.asset.json";

const URL = "https://giovannibrees.com/blog/ai-becomes-useful-when-you-give-it-context";
const TITLE = "AI Becomes Useful When You Give It Context";
const DESC = "I built a SaaS around Inbox Zero, then burned out on it. Here's what finally fixed the hum — and the three places every business owner should connect AI first.";

const faq = [
  {
    q: "Why isn't AI saving me more time today?",
    a: "Because most people use AI like a chat window. It can advise, draft, and think with you — but you still have to copy, paste, upload, and act on everything yourself. The unlock isn't a smarter model, it's giving AI context by connecting it to where the work actually lives.",
  },
  {
    q: "Where should a business owner connect AI first?",
    a: "Three places: your inbox, your calendar, and your files. Inbox removes the daily avalanche. Calendar exposes misalignment between your stated priorities and how you actually spend your week. Files turn dead storage into searchable business memory.",
  },
  {
    q: "How much time does email actually cost?",
    a: "McKinsey found knowledge workers spend roughly 28% of their workweek on email — about 2.6 hours every day. UC Irvine research shows constant email keeps people in a sustained state of high alert; stress and heart rates drop when it's removed.",
  },
  {
    q: "Will AI send emails on my behalf without my approval?",
    a: "Not in the workflow I use. The agent scans, tags, and drafts replies in your voice and queues them in your drafts folder. You review, approve, and send. You stay the editor; the agent does the first pass.",
  },
];

const upsert = (sel: string, create: () => HTMLElement, apply: (el: any) => void) => {
  let el = document.querySelector(sel) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  apply(el);
};

const BlogPostContext = () => {
  useEffect(() => {
    document.title = `${TITLE} | Giovanni Brees`;

    upsert('meta[name="description"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    }, (m) => m.setAttribute("content", DESC));

    upsert('link[rel="canonical"]', () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    }, (l) => l.setAttribute("href", URL));

    const ogTags: Array<[string, string]> = [
      ["og:title", TITLE],
      ["og:description", DESC],
      ["og:url", URL],
      ["og:type", "article"],
      ["og:site_name", "Giovanni Brees"],
      ["og:image", `https://giovannibrees.com${heroImage.url}`],
    ];
    ogTags.forEach(([p, c]) => {
      upsert(`meta[property="${p}"]`, () => {
        const m = document.createElement("meta");
        m.setAttribute("property", p);
        return m;
      }, (m) => m.setAttribute("content", c));
    });

    const tw: Array<[string, string]> = [
      ["twitter:card", "summary_large_image"],
      ["twitter:title", TITLE],
      ["twitter:description", DESC],
      ["twitter:image", `https://giovannibrees.com${heroImage.url}`],
    ];
    tw.forEach(([n, c]) => {
      upsert(`meta[name="${n}"]`, () => {
        const m = document.createElement("meta");
        m.setAttribute("name", n);
        return m;
      }, (m) => m.setAttribute("content", c));
    });

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${URL}#blogposting`,
      "mainEntityOfPage": { "@type": "WebPage", "@id": URL },
      "headline": TITLE,
      "description": DESC,
      "datePublished": "2026-06-02",
      "dateModified": "2026-06-02",
      "author": { "@type": "Person", "name": "Giovanni Brees", "url": "https://giovannibrees.com" },
      "publisher": {
        "@type": "Organization",
        "name": "Giovanni Brees",
        "url": "https://giovannibrees.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://giovannibrees.com/lovable-uploads/79bc1d36-61da-4add-8149-8a4bb5a6a764.png",
        },
      },
      "image": [`https://giovannibrees.com${heroImage.url}`],
      "inLanguage": "en",
    };

    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://giovannibrees.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://giovannibrees.com/blog" },
        { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL },
      ],
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faq.map(({ q, a }) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a },
      })),
    };

    document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    [blogPosting, breadcrumb, faqSchema].forEach((obj) => {
      const s = document.createElement("script");
      s.setAttribute("type", "application/ld+json");
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    });

    return () => {
      document.title = "Giovanni Brees";
    };
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden pt-16">
      <Navbar />

      <section className="bg-gradient-to-br from-background via-primary/5 to-accent/10 py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 mb-8 text-muted">
            <Badge variant="secondary" className="bg-accent/10 text-accent">
              AI &amp; Operations
            </Badge>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Giovanni Brees</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>June 2, 2026</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            {TITLE}
          </h1>

          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-12">
            I used to be so good at Inbox Zero that I built a SaaS around it. Then the volume broke me. Here's what finally fixed the hum.
          </p>

          <div className="rounded-2xl overflow-hidden border border-hairline mb-12">
            <img
              src={heroImage.url}
              alt="AI becomes useful when you give it context — inbox, calendar, and files connected"
              className="w-full h-auto"
              loading="eager"
            />
          </div>

          <div className="bg-gradient-to-r from-accent/5 to-secondary/5 p-8 rounded-lg border border-accent/20 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Quick Q&amp;A</h2>
            <div className="space-y-6">
              {faq.map(({ q, a }) => (
                <div key={q}>
                  <p className="font-semibold text-foreground mb-1">{q}</p>
                  <p className="text-foreground/85 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator className="mb-12" />

          <article className="prose prose-lg max-w-none">
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                I used to be so good at Inbox Zero that I built a SaaS around it.
              </p>

              <p>
                Meet Oscar (
                <a href="https://www.meetoscar.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  www.meetoscar.com
                </a>
                ) was born from that obsession. The idea that your inbox shouldn't own you. That you should be able to close your laptop on a Friday and not feel like you're already behind.
              </p>

              <p>I still believe that.</p>

              <p>
                But somewhere in the last few years, something shifted. The volume kept climbing. The protocols I'd built started cracking under the weight. Every morning felt like I was Sisyphus. I'd get to zero, feel good for maybe an hour, and then the avalanche would start again.
              </p>

              <p>
                What I didn't see at the time was what that was doing to me underneath the surface. Not a crisis. Just a hum. A low-grade background stress that never fully switched off. Not on a good day. Not on a weekend. Not on vacation. Just always there, somewhere behind whatever else I was doing.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">The thought that changed it</h2>

              <p>
                Back in January I had a thought. What if AI could actually fix this, not by giving me advice about it, but by doing some of the work itself?
              </p>

              <p>
                It couldn't be that hard. I follow the same protocol every day.
              </p>

              <p>
                So I built an agent that scans my inbox a couple of times a day, tags every message under one of ten categories, and for anything tagged "Needs reply," drafts a response in my voice and queues it in my drafts folder. I review the drafts. I approve what I want. I send.
              </p>

              <p className="text-xl font-medium text-foreground">
                That hum is gone.
              </p>

              <p>
                And that experience cracked something open for me. Because what I built wasn't a smarter AI. I didn't fine-tune a model or engineer some complex prompt. What I did was give it context. I connected it to where I actually work.
              </p>

              <p>
                That's the thing most people miss. Your AI is a brilliant advisor trapped behind a chat window. It tells you how to handle a difficult client. It drafts a plan. It helps you think through a decision. Then it sits there and waits for you to copy, paste, upload, and do all the actual work yourself.
              </p>

              <p>
                Context is what changes that. And there are three places every business owner can start.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">1. Connect your inbox</h2>

              <p>
                The numbers on this are brutal. McKinsey found the average knowledge worker spends 28% of their workweek on email. That's 2.6 hours every single day, not doing real work, just managing the queue.
              </p>

              <p>
                UC Irvine researchers found that constant email keeps people in a permanent state of high alert. When they cut people off from email entirely, heart rates dropped and stress returned to normal.
              </p>

              <p>
                That's the hum. It has a name. It has a measurable cost.
              </p>

              <p>
                When AI handles the first pass, you're not the bottleneck anymore. You're the editor. You open your inbox to a sorted queue and a set of first drafts, not a wall of two hundred unread messages. Your job becomes approving and refining, not starting from scratch every single time.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">2. Connect your calendar</h2>

              <p>
                Your calendar tells the truth about your priorities. You might say certain things matter most. Your calendar will either confirm that or expose the gap.
              </p>

              <p>
                When AI can see your calendar, it can review your week before you're trapped inside it. It can flag every meeting that doesn't clearly connect to what you've said your priorities are. It won't cancel anything. That's your call. But it surfaces the misalignment so you can make the decision.
              </p>

              <p>
                It can also build you prep briefs. For every new person on your calendar, it can pull together their role, company background, and recent news so you walk into the conversation prepared instead of cold.
              </p>

              <p>
                And for the people you already manage, it can review your last set of notes and emails with each person, summarize what was discussed, what was promised, and what needs follow-up, so your first ten minutes aren't wasted reconstructing what already happened.
              </p>

              <p className="text-xl font-medium text-foreground">
                Leadership runs on context. When you lose context, meetings get fuzzy, decisions slow down, accountability leaks.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">3. Connect your files</h2>

              <p>
                This is where your business memory actually lives. Contracts. Proposals. SOPs. Meeting notes. Financial reports. Strategy docs. Customer research. Most of it sitting in folders nobody wants to open.
              </p>

              <p>
                Once I connected AI to my Google Drive, I could finally ask real questions. It proposed a full reorganization plan first. I reviewed it, approved it, and let it execute. Thousands of files renamed, dated, and sorted into a structure that finally made sense.
              </p>

              <p>
                It did in two hours what I'd been avoiding for two years.
              </p>

              <p>
                But the real unlock wasn't the reorganization. It was what became possible after.
              </p>

              <p>
                Which contracts renew this quarter? Which workflows are undocumented? Which projects are stalled because I'm still the only person who can unblock them? Which recurring tasks belong on a Not-to-Do list?
              </p>

              <p className="text-xl font-medium text-foreground">
                Your files stop being storage and start being leverage.
              </p>

              <Separator className="my-12" />

              <h2 className="text-3xl font-bold text-foreground mb-4">What I know now</h2>

              <p>
                Here's what I know now that I didn't when I was building Meet Oscar. Email was always the symptom. The real problem was that I was the bottleneck for too many things that didn't need my judgment. They just needed my time.
              </p>

              <p>
                AI doesn't fix that by being smarter. It fixes it by having context. And you give it context by connecting it to where the work actually lives.
              </p>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg border border-accent/20 my-12">
                <p className="text-xl font-bold text-foreground mb-4">
                  Three moves. Your inbox, your calendar, your files.
                </p>
                <p className="text-lg text-foreground mb-4">
                  Start with one. The one that, if you set it up this week, would give you back the most margin.
                </p>
                <p className="text-lg font-medium text-foreground">
                  You provide the judgment. The agent provides the labor.
                </p>
              </div>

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
                  Giovanni Brees is a founder and product strategist focused on product launches and AI automation. He builds high-signal validation and go-to-market systems that help teams move faster, reduce guesswork, and scale execution.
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

export default BlogPostContext;
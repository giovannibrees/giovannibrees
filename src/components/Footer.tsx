
import { Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-8 bg-background border-t border-hairline text-ink-mute">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-wrap items-center justify-between gap-6 text-[13.5px]">
        <div className="flex flex-wrap gap-7">
          <Link to="/privacy" className="hover:text-ink transition-colors">Privacy</Link>
          <Link to="/cookies" className="hover:text-ink transition-colors">Cookies</Link>
          <Link to="/sitemap" className="hover:text-ink transition-colors">Sitemap</Link>
          <a
            href="https://www.linkedin.com/in/giovannibrees/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
        </div>
        <div>© 2026 Giovanni Brees. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;

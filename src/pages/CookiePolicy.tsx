
import { useEffect } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const CookiePolicy = () => {
  useEffect(() => {
    document.title = "Cookie Policy | Giovanni Brees";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'How giovannibrees.com uses cookies and similar tracking technologies, and the choices available to you.');
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://giovannibrees.com/cookies';
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-8 text-white/90">
          <h1 className="text-3xl font-bold mb-6 text-white">Cookie Policy</h1>
          <p className="text-sm text-white/60 mb-8">
            Effective Date: March 2024<br />
            Last Updated: January 2025
          </p>

          <p className="mb-6">
            This Cookie Policy explains how giovannibrees.com ("we," "us," or "our") uses cookies and similar tracking 
            technologies on our website. By using our website, you consent to our use of cookies as outlined in this policy.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">1. What Are Cookies?</h2>
          <p className="mb-6">
            Cookies are small text files stored on your device when you visit a website. They help us improve 
            website functionality, analyze performance, and provide a personalized experience.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">2. Types of Cookies We Use</h2>
          <p className="mb-3">
            We use the following types of cookies on giovannibrees.com:
          </p>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">a. Essential Cookies (Strictly Necessary)</h3>
          <p className="mb-4">
            These cookies are necessary for the website to function properly and cannot be disabled in our system. They include:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Session cookies for authentication and security.</li>
            <li>Cookies that remember your cookie preferences.</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">b. Performance & Analytics Cookies</h3>
          <p className="mb-4">
            These cookies help us understand how visitors interact with our website by collecting data on page visits, time spent, and browsing behavior. We use:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Google Analytics or similar tools to track website traffic.</li>
            <li>Heatmaps and session tracking to improve user experience.</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">c. Functional Cookies</h3>
          <p className="mb-4">
            These cookies enhance website functionality by remembering preferences such as:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Language settings.</li>
            <li>Login details for a seamless experience.</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">d. Marketing & Advertising Cookies</h3>
          <p className="mb-4">
            We use these cookies to deliver personalized ads and measure ad performance. They help us:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Display relevant advertisements based on your interests.</li>
            <li>Track interactions with marketing campaigns.</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">3. How We Use Cookies</h2>
          <p className="mb-4">We use cookies to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Enhance website performance and usability.</li>
            <li>Analyze website traffic and improve content.</li>
            <li>Provide targeted advertising (if applicable).</li>
            <li>Ensure website security and prevent fraud.</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">4. Third-Party Cookies</h2>
          <p className="mb-4">
            Some cookies may be set by third-party services, such as:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Google Analytics for performance tracking.</li>
            <li>Social media platforms (e.g., Facebook, LinkedIn) if you engage with embedded content.</li>
            <li>Advertising networks that deliver targeted ads.</li>
          </ul>
          <p className="mb-6">
            We do not control these third-party cookies. Please check their respective privacy policies for more details.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">5. Managing Your Cookie Preferences</h2>
          <p className="mb-4">
            You have control over cookies through:
          </p>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">a. Browser Settings</h3>
          <p className="mb-4">
            You can block or delete cookies via your browser settings. Steps may vary depending on your browser:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Google Chrome: Manage cookies</li>
            <li>Firefox: Manage cookies</li>
            <li>Safari: Manage cookies</li>
            <li>Edge: Manage cookies</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">b. Cookie Banner & Consent Management</h3>
          <p className="mb-4">
            Upon your first visit, you can accept, reject, or customize cookie settings via our cookie banner.
          </p>

          <h3 className="text-lg font-medium mt-6 mb-2 text-white">c. Opting Out of Targeted Ads</h3>
          <p className="mb-4">
            You can opt out of interest-based advertising via:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Network Advertising Initiative (NAI): www.networkadvertising.org/choices</li>
            <li>Digital Advertising Alliance (DAA): www.aboutads.info/choices</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">6. Changes to This Cookie Policy</h2>
          <p className="mb-6">
            We may update this Cookie Policy periodically. Changes will be posted on this page, and where required, we will request renewed consent.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4 text-white">7. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about our Cookie Policy, please contact us at:
          </p>
          <p className="mb-6">
            📩 Email: info@giovannibrees.com
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicy;

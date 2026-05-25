
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Giovanni Brees";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'How Giovanni Brees collects, uses, and protects personal data on giovannibrees.com.');
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://giovannibrees.com/privacy';
  }, []);
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <div className="prose prose-invert mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-white">Privacy Policy</h1>
          <p className="text-white/70 text-sm mb-8">
            <span className="block">Effective Date: March 2024</span>
            <span className="block">Last Updated: January 2025</span>
          </p>

          <p className="text-white/80 mb-6">
            Welcome to giovannibrees.com ("we," "us," or "our"). Your privacy is important to us, and we are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and protect your information when you visit our website.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">1. Information We Collect</h2>
          <p className="text-white/80 mb-4">
            We collect and process different types of personal data, depending on how you interact with our website:
          </p>

          <h3 className="text-xl font-medium mt-6 mb-3 text-white">a. Information You Provide to Us</h3>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-4">
            <li><strong>Contact Information</strong> – When you contact us via email, form submissions, or other means, we may collect your name, email address, and any other details you provide.</li>
            <li><strong>Account Information</strong> – If we offer account registration, we may collect login credentials and profile details.</li>
            <li><strong>Payment Information</strong> – If you make purchases through our website, we may collect payment details (processed securely by third-party payment processors).</li>
          </ul>

          <h3 className="text-xl font-medium mt-6 mb-3 text-white">b. Information We Collect Automatically</h3>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-4">
            <li><strong>Cookies and Tracking Technologies</strong> – We use cookies and analytics tools to understand how you interact with our site, including IP addresses, browser types, and device information.</li>
            <li><strong>Usage Data</strong> – Information about your browsing behavior, pages visited, and referral sources.</li>
          </ul>

          <h3 className="text-xl font-medium mt-6 mb-3 text-white">c. Information from Third Parties</h3>
          <p className="text-white/80 mb-6">
            We may receive data from third-party services (e.g., analytics providers, marketing platforms, or social media networks) if you engage with our content on those platforms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">2. How We Use Your Information</h2>
          <p className="text-white/80 mb-4">
            We process personal data for the following purposes:
          </p>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-6">
            <li>To provide, maintain, and improve our website and services.</li>
            <li>To communicate with you, respond to inquiries, and send updates.</li>
            <li>To personalize content and improve user experience.</li>
            <li>To process transactions securely.</li>
            <li>To comply with legal obligations and prevent fraud or abuse.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">3. Legal Bases for Processing (GDPR Compliance)</h2>
          <p className="text-white/80 mb-4">
            If you are located in the European Economic Area (EEA), we process your data based on:
          </p>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-6">
            <li><strong>Consent</strong> – When you opt-in to receive marketing emails or cookies.</li>
            <li><strong>Legitimate Interests</strong> – To improve our website, respond to inquiries, or prevent fraud.</li>
            <li><strong>Contractual Necessity</strong> – If we provide services you requested.</li>
            <li><strong>Legal Obligations</strong> – If required by law enforcement or regulatory authorities.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">4. How We Share Your Information</h2>
          <p className="text-white/80 mb-4">
            We do not sell your personal data. However, we may share your data with:
          </p>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-6">
            <li><strong>Service Providers</strong> – Trusted third-party vendors (e.g., hosting, analytics, email services).</li>
            <li><strong>Legal and Compliance Requirements</strong> – If required by law, court order, or regulatory authority.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">5. Your Rights</h2>
          <h3 className="text-xl font-medium mt-6 mb-3 text-white">If You Are in the EU/EEA (GDPR Rights):</h3>
          <p className="text-white/80 mb-4">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-4">
            <li>Access your personal data.</li>
            <li>Request correction or deletion of your data.</li>
            <li>Object to or restrict processing.</li>
            <li>Withdraw consent at any time.</li>
            <li>Request data portability.</li>
          </ul>
          <p className="text-white/80 mb-6">
            To exercise your rights, contact us at info@giovannibrees.com.
          </p>

          <h3 className="text-xl font-medium mt-6 mb-3 text-white">If You Are in the US (CCPA and Other Privacy Laws):</h3>
          <p className="text-white/80 mb-4">
            Depending on your state, you may have the right to:
          </p>
          <ul className="list-disc pl-6 text-white/80 space-y-2 mb-6">
            <li>Request access to the personal information we collect.</li>
            <li>Request deletion of your data.</li>
            <li>Opt out of certain data sharing practices.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">6. Data Retention</h2>
          <p className="text-white/80 mb-6">
            We retain your personal data only as long as necessary for the purposes outlined in this policy or as required by law.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">7. Data Security</h2>
          <p className="text-white/80 mb-6">
            We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">8. Cookies and Tracking Technologies</h2>
          <p className="text-white/80 mb-6">
            We use cookies and similar technologies to enhance user experience. You can manage cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">9. Third-Party Links</h2>
          <p className="text-white/80 mb-6">
            Our website may contain links to third-party sites. We are not responsible for their privacy practices, and we encourage you to review their policies.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">10. Changes to This Policy</h2>
          <p className="text-white/80 mb-6">
            We may update this Privacy Policy from time to time. We will notify you of significant changes by posting an updated version on our website.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">11. Contact Us</h2>
          <p className="text-white/80 mb-6">
            If you have any questions about this Privacy Policy or wish to exercise your rights, contact us at:
            <br />
            📩 Email: info@giovannibrees.com
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

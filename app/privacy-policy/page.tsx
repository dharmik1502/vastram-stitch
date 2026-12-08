import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import ContactInline from "@/components/ContactInline";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Vastram Stitch privacy policy: what information we collect through this website, how we use it, cookies, data security and your rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="muted">Effective Date: {site.policyEffectiveDate}</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vastram Stitch respects your privacy and is committed to protecting the personal information of visitors
            to this website.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect information that visitors voluntarily provide through contact forms, including:</p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Message or inquiry details</li>
          </ul>
          <p>
            Technical information such as browser type, device information and website usage data may also be
            collected where applicable.
          </p>

          <h2>2. How We Use Information</h2>
          <p>We may use collected information to:</p>
          <ul>
            <li>Respond to inquiries.</li>
            <li>Provide requested information.</li>
            <li>Improve website functionality.</li>
            <li>Maintain website security.</li>
            <li>Communicate regarding business inquiries.</li>
          </ul>

          <h2>3. Information Sharing</h2>
          <p>
            We do not sell personal information collected through this website. Information may be shared with service
            providers when necessary to operate the website or comply with applicable legal obligations.
          </p>

          <h2>4. Cookies</h2>
          <p>
            This website may use cookies or similar technologies to improve functionality and understand website usage.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We take reasonable measures to protect information submitted through our website. However, no internet
            transmission or storage method can be guaranteed to be completely secure.
          </p>

          <h2>6. External Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of
            external websites.
          </p>

          <h2>7. Your Rights</h2>
          <p>
            You may contact us to request access, correction or deletion of personal information where applicable under
            relevant laws.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            For privacy-related questions, contact us{site.privacyEmail || site.email ? ":" : <> through our <Link href="/contact">contact page</Link>:</>}
          </p>
          <ContactInline email={site.privacyEmail} />
        </div>
      </section>
    </>
  );
}

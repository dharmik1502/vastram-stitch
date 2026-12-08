import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import ContactInline from "@/components/ContactInline";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using the Vastram Stitch website, including website usage, intellectual property, third-party links and limitation of liability.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Terms &amp; Conditions</h1>
          <p className="muted">Effective Date: {site.policyEffectiveDate}</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Welcome to the Vastram Stitch website. By accessing or using this website, you agree to these Terms &amp;
            Conditions.
          </p>

          <h2>1. Website Usage</h2>
          <p>
            You agree to use this website only for lawful purposes and in a manner that does not violate applicable
            laws or the rights of others.
          </p>

          <h2>2. Intellectual Property</h2>
          <p>
            Unless otherwise stated, website content, branding, text, graphics and other materials are owned by
            Vastram Stitch or used with appropriate permission.
          </p>
          <p>Unauthorized reproduction or distribution is prohibited.</p>

          <h2>3. Service Information</h2>
          <p>
            Information about our services is provided for general informational purposes. Specific project scope,
            pricing, timelines and deliverables will be agreed upon separately.
          </p>

          <h2>4. Third-Party Links</h2>
          <p>
            We may provide links to third-party websites. We do not control or accept responsibility for their content
            or policies.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            We make reasonable efforts to maintain accurate website information and reliable access. However, we do not
            guarantee uninterrupted availability or error-free content.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            We may update these Terms &amp; Conditions from time to time. Updated terms will be published on this page.
          </p>

          <h2>7. Contact</h2>
          <p>
            For questions regarding these terms{site.email ? ":" : <>, use our <Link href="/contact">contact page</Link>:</>}
          </p>
          <ContactInline />
        </div>
      </section>
    </>
  );
}

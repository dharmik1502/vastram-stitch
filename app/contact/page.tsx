import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Discuss Your Project",
  description:
    "Get in touch with Vastram Stitch about your mobile app, web platform or custom software project. Email us your requirements and we will respond.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const host = site.url.replace(/^https?:\/\//, "");
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Get In Touch</h1>
          <p className="lead">
            We would love to hear about your project, business requirements or collaboration opportunities.
          </p>
          <p className="lead">
            Whether you are planning a mobile application, web platform or custom software solution, our team is
            available to discuss your requirements.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="card">
            <h2 className="h3">Business Information</h2>
            <dl className="info">
              <dt>Company</dt>
              <dd>{site.name}</dd>
              <dt>Business Type</dt>
              <dd>{site.businessType}</dd>
              <dt>Website</dt>
              <dd><a href={site.url}>{host}</a></dd>
              {site.address && (<><dt>Business Address</dt><dd>{site.address}</dd></>)}
              {site.email && (<><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></>)}
              {site.phone && (<><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd></>)}
            </dl>
            {site.email && (
              <p className="contact-cta">
                <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`}>
                  Email Us
                </a>
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

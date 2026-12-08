import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Our Services: Android, iOS, Web & Custom Software",
  description:
    "Technology services from Vastram Stitch: Android and iOS app development, web applications, custom software, UI/UX design and API & backend development.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Technology Services</h1>
          <p className="lead">From idea to launch: design, development and maintenance for mobile and web.</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid grid-3">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="card">
              <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="h3">{s.title}</h2>
              <p className="muted">{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section cta">
        <div className="container">
          <h2>Have a project in mind?</h2>
          <p className="lead">Tell us about your requirements and we&rsquo;ll get back to you.</p>
          <Link href="/contact" className="btn">Get In Touch</Link>
        </div>
      </section>
    </>
  );
}

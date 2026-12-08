import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Vastram Stitch | App & Web Development Company" },
  description:
    "Vastram Stitch turns ideas into powerful digital products: Android and iOS apps, web applications, custom software and UI/UX design that is reliable and scalable.",
  alternates: { canonical: "/" },
};

const expertise = [
  "Android Application Development",
  "iOS Application Development",
  "Web Application Development",
  "Custom Software Solutions",
  "UI/UX Design",
];

const whatWeDo = [
  {
    title: "Mobile App Development",
    text: "We develop user-friendly mobile applications with modern interfaces, reliable functionality and scalable architecture.",
  },
  {
    title: "Web Development",
    text: "We create responsive websites and web applications designed for performance, usability and accessibility.",
  },
  {
    title: "Custom Software Development",
    text: "We develop software solutions based on specific business requirements and operational workflows.",
  },
  {
    title: "UI/UX Design",
    text: "We design intuitive digital experiences that make applications easy to understand and use.",
  },
];

const whyUs = [
  "User-focused development",
  "Modern development technologies",
  "Scalable application architecture",
  "Performance-oriented solutions",
  "Focus on quality and reliability",
];

const approach = [
  "Understanding project requirements",
  "Planning and UI/UX design",
  "Development and implementation",
  "Testing and quality assurance",
  "Deployment and maintenance",
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">App Development · Web Development · Digital Solutions</p>
            <h1>Building Smart Digital Experiences</h1>
            <p className="lead">
              Vastram Stitch is an app development and technology company focused on building innovative mobile
              applications, web platforms and custom digital solutions.
            </p>
            <p className="lead">
              We combine modern technologies, creative design and reliable development practices to transform ideas
              into useful digital products.
            </p>
            <div className="actions">
              <Link href="/services" className="btn">Explore Services</Link>
              <Link href="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
          <div className="card hero-card">
            <h2 className="h3">Our Expertise</h2>
            <ul className="checklist">
              {expertise.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What We Do</h2>
          <p className="lead">
            We build digital products that help businesses improve their operations, connect with customers and grow
            their online presence.
          </p>
          <div className="grid grid-4">
            {whatWeDo.map((s) => (
              <div key={s.title} className="card">
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container two-col">
          <div>
            <h2>Why Choose Vastram Stitch?</h2>
            <ul className="checklist">
              {whyUs.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </div>
          <div>
            <h2>Our Development Approach</h2>
            <ol className="steps">
              {approach.map((a) => <li key={a}>{a}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="container">
          <h2>Let&rsquo;s Build Something Together</h2>
          <p className="lead">
            Have a project idea or need a technology partner? Contact Vastram Stitch to discuss your requirements.
          </p>
          <Link href="/contact" className="btn">Get In Touch</Link>
        </div>
      </section>
    </>
  );
}

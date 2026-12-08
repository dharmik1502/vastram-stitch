import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us: Mission, Vision & Values",
  description:
    "Learn about Vastram Stitch, an app development company creating practical mobile apps, web platforms and custom software. Our mission, vision and core values.",
  alternates: { canonical: "/about" },
};

const values = ["Innovation", "Transparency", "Quality", "Reliability", "Continuous Improvement"];

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>About Vastram Stitch</h1>
          <p className="lead">
            Vastram Stitch is an app development company focused on creating practical digital products and
            technology solutions.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            We work on mobile applications, web platforms and custom software designed to solve real-world problems.
          </p>
          <p>
            Our approach combines modern technologies, thoughtful design and structured development practices to create
            reliable digital experiences.
          </p>
        </div>
        <div className="container grid grid-2 spaced">
          <div className="card">
            <h2 className="h3">Our Mission</h2>
            <p className="muted">
              Our mission is to make technology accessible and useful by developing innovative, reliable and
              user-friendly digital solutions.
            </p>
          </div>
          <div className="card">
            <h2 className="h3">Our Vision</h2>
            <p className="muted">
              Our vision is to build meaningful digital products that help individuals, startups and businesses succeed
              in an increasingly digital world.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2>Our Core Values</h2>
          <ul className="pills">
            {values.map((v) => <li key={v}>{v}</li>)}
          </ul>
          <h2 className="spaced">Our Expertise</h2>
          <p className="lead">
            Our development expertise includes modern frontend technologies, backend systems, databases, APIs and
            mobile application development.
          </p>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Products & Digital Solutions",
  description:
    "Products and digital solutions by Vastram Stitch: mobile applications, productivity tools, business applications and interactive digital experiences.",
  alternates: { canonical: "/products" },
};

const categories = [
  "Productivity Applications",
  "Business Applications",
  "Utility Applications",
  "Entertainment Applications",
  "Digital Platforms",
];

export default function ProductsPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Products &amp; Digital Solutions</h1>
          <p className="lead">
            Vastram Stitch develops and works on digital products across different categories.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Our product portfolio includes mobile applications, productivity tools, business applications and
            interactive digital experiences.
          </p>
          <p>
            We aim to create products that offer useful functionality, simple navigation and a consistent user
            experience.
          </p>
          <h2>Product Categories</h2>
          <ul className="pills">
            {categories.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2>Our Apps</h2>
            <div className="grid grid-3">
              {products.map((p) => (
                <article key={p.name} className="card">
                  {p.screenshot && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.screenshot} alt={`${p.name} screenshot`} className="shot" loading="lazy" />
                  )}
                  <p className="eyebrow">{p.category}</p>
                  <h3>{p.name}</h3>
                  <p className="muted">{p.description}</p>
                  <div className="actions">
                    {p.playStoreUrl && (
                      <a href={p.playStoreUrl} className="btn" target="_blank" rel="noopener noreferrer">
                        Get it on Google Play
                      </a>
                    )}
                    {p.appStoreUrl && (
                      <a href={p.appStoreUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                        App Store
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section cta">
        <div className="container">
          <h2>Want an app like this for your business?</h2>
          <Link href="/contact" className="btn">Contact Us</Link>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="container">
        <h1>Page not found</h1>
        <p className="lead">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
        <Link href="/" className="btn">Back to home</Link>
      </div>
    </section>
  );
}

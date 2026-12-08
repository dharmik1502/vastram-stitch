import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Image src="/logo.png" alt={site.name} width={640} height={585} className="footer-logo" />
          <p className="muted">{site.tagline}</p>
          <p className="muted">App Development | Web Development | Digital Solutions</p>
        </div>
        <nav aria-label="Footer">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="footer-contact">
          {site.legal.map((item) => (
            <p key={item.href}><Link href={item.href}>{item.label}</Link></p>
          ))}
          {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
          {site.phone && <p className="muted">{site.phone}</p>}
          {site.address && <p className="muted">{site.address}</p>}
        </div>
      </div>
      <p className="container copyright muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}

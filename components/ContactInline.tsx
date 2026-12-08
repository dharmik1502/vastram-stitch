import { site } from "@/lib/site";

/** Contact block used at the end of the legal pages. */
export default function ContactInline({ email }: { email?: string }) {
  const mail = email || site.email;
  return (
    <p>
      <strong>{site.name}</strong>
      <br />
      {mail && (<>Email: <a href={`mailto:${mail}`}>{mail}</a><br /></>)}
      Website: <a href={site.url}>{site.url}</a>
    </p>
  );
}

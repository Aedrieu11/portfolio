import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeButton({ href, primary = false }: { href: string | null; primary?: boolean }) {
  const style = `btn ${primary ? "btn-primary" : ""}`;
  const body = (
    <>
      <Download size={16} aria-hidden /> Download Resume
    </>
  );
  return href ? (
    <a className={style} href={href} download>{body}</a>
  ) : (
    <span className={`${style} btn-off`} aria-disabled="true" title="Resume coming soon">{body}</span>
  );
}

export function SocialLinks({ withEmail = false }: { withEmail?: boolean }) {
  const links = [
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
    ...(withEmail
      ? [{ label: "Email", href: profile.email && `mailto:${profile.email}`, Icon: Mail }]
      : []),
  ];
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          {href ? (
            <a className="btn" href={href} target="_blank" rel="noreferrer">
              <Icon size={16} aria-hidden /> {label}
            </a>
          ) : (
            <span className="btn btn-off" aria-disabled="true" title={`${label} coming soon`}>
              <Icon size={16} aria-hidden /> {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Tags({ items }: { items: string[] }) {
  if (!items.length) return <p className="text-sm text-muted">To be added</p>;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">{item}</li>
      ))}
    </ul>
  );
}

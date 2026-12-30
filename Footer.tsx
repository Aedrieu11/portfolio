import Link from "next/link";
import { profile } from "@/data/profile";
import { navLinks } from "./nav-links";
import { SocialLinks } from "./ui";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line py-10">
      <div className="container-x space-y-6">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.title}</p>
        </div>
        <ul className="flex flex-wrap gap-5 text-sm text-muted">
          {navLinks.map((l) => (
            <li key={l.href}><Link className="hover:text-white" href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
        <SocialLinks withEmail />
        <p className="text-xs text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

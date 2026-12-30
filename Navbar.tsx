"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "./nav-links";
import { ResumeButton } from "./ui";

export default function Navbar({ resume }: { resume: string | null }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="container-x flex flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/" aria-label="Aedrieu Constantino, home" className="grid h-10 w-10 place-items-center rounded-lg border border-accent font-display font-bold text-accent">
          AC
        </Link>
        <button className="btn md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col items-start gap-4 pb-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:pb-0`}>
          {navLinks.map((link) => {
            const active = link.href === "/projects" ? path.startsWith("/projects") : link.href === "/" && path === "/";
            return (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`text-sm transition hover:text-white ${active ? "text-accent" : "text-muted"}`}>
                {link.label}
              </Link>
            );
          })}
          <ResumeButton href={resume} />
        </div>
      </nav>
    </header>
  );
}

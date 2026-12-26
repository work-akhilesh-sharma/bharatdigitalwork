"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, wrap } from "../ui/UI";
import { useState } from "react";
import { contactHref, navLinks } from "@/data/content";
import NavLink from "../ui/NavLink";


export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) => `transition-colors hover:text-leaf ${pathname === href ? "font-semibold text-leaf" : "text-ink/70"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">

        <div className={`${wrap} flex h-14 items-center justify-between gap-4`}>
          <Link href="/" className="text-lg font-bold">
            Bharat Digital Work
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
            {navLinks.map((l) => (
              // <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              //   {l.label}
              // </Link>
              <NavLink key={l.href} href={l.href} ready={l.ready} className={linkClass(l.href)}>
                {l.label}
              </NavLink>
            ))}  
          </nav>

          <Button href={contactHref} className="!py-2 !text-sm">Start a Project</Button>

          {/* Mobile button */}  
          <button
            className="rounded-md border border-line px-3 py-1.5 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            >
            {open ? "Close" : "Menu"}
          </button>

          {/* Mobile panel */}
          {open && (
            <nav id="mobile-nav" aria-label="Mobile" className={`${wrap} flex flex-col pb-3 lg:hidden`}>
              {navLinks.map((l) => (
                <NavLink key={l.href} href={l.href} ready={l.ready} className={`border-t border-line py-3 ${linkClass(l.href)}`} onClick={() => setOpen(false)}>
                  {l.label}
                </NavLink>
              ))}     
            </nav>
          )}
        </div>
    </header>
  );
}

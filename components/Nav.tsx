"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/content";

const links = [
  ["Dashboard", "/"],
  ["Journey", "/#journey"],
  ["Projects", "/#projects"],
  ["AI Studio", "/#ai-studio"],
  ["Skills", "/#skills"],
  ["Why Hire Me", "/#hire"],
  ["Resume", "/resume"],
  ["Contact", "/#contact"]
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/8 bg-ink/55 backdrop-blur-2xl light:bg-white/75">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <Link className="font-display text-lg font-semibold text-white light:text-ink" href="/">
          {profile.siteName}
        </Link>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([label, href]) => (
            <Link className="text-sm font-medium text-slate-300 transition hover:text-aqua light:text-slate-700" href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
        <button
          aria-expanded={open}
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white lg:hidden light:text-ink"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/8 bg-ink/95 px-5 py-4 lg:hidden light:bg-white">
          {links.map(([label, href]) => (
            <Link className="block py-3 text-slate-200 light:text-ink" href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}

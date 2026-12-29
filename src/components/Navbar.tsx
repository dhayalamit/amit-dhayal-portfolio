"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useActiveSection, type SectionId } from "@/hooks/useActiveSection";
import { useExperience } from "@/hooks/useQualityMode";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const activeSection = useActiveSection();
  const { motionEnabled } = useExperience();

  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const sync = () => setFloating(window.scrollY > 24);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      window.history.replaceState(null, "", `#${id}`);
      target.scrollIntoView({
        behavior: motionEnabled ? "smooth" : "auto",
        block: "start",
      });
    }
  };

  const links = NAV_ITEMS.map(({ id, label }) => (
    <li key={id}>
      <button type="button" onClick={() => handleNavClick(id)}
        aria-current={(pathname === "/" ? activeSection : "projects") === id ? "location" : undefined}>
        <span>{label}</span>
      </button>
    </li>
  ));

  return (
    <header className="portfolio-nav" data-floating={floating || pathname !== "/"}>
      <nav aria-label="Primary Navigation">
        <Link href="/#home" onClick={(event) => {
          if (pathname === "/") {
            event.preventDefault();
            handleNavClick("home");
          }
        }} className="nav-name">{portfolioConfig.personal.name}</Link>
        <ul className="hidden items-center gap-8 md:flex">{links}</ul>
        <button type="button" onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen} aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center md:hidden">
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <ul id="mobile-nav-drawer" hidden={!mobileOpen} aria-hidden={!mobileOpen}
          className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-white/15 bg-[#252526] px-6 py-3 shadow-xl md:hidden">
          {links}
        </ul>
      </nav>
    </header>
  );
}

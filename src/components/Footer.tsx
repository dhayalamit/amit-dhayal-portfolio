import Image from "next/image";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export function Footer() {
  const { personal, contact } = portfolioConfig;

  return (
    <footer className="relative z-10 border-t border-slate-800/70 bg-[#050608]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-slate-900 font-display text-xs font-bold text-sky-400">
              {personal.portraitPath ? (
                <Image src={personal.portraitPath} alt="" width={28} height={28} className="rounded-md" />
              ) : personal.monogram}
            </span>
            <span className="font-display text-sm font-semibold text-slate-200">
              {personal.name}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            {personal.title} · {personal.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-5 text-xs text-slate-400">
          <Link href="/#home" className="hover:text-sky-400">
            Home
          </Link>
          <Link href="/#about" className="hover:text-sky-400">
            About
          </Link>
          <Link href="/#projects" className="hover:text-sky-400">
            Projects
          </Link>
          <Link href="/#resume" className="hover:text-sky-400">
            Resume
          </Link>
          <Link href="/#contact" className="hover:text-sky-400">
            Contact
          </Link>
          {contact.githubUrl && (
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              GitHub
            </a>
          )}
          {contact.linkedinUrl && (
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              LinkedIn
            </a>
          )}
        </nav>

        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {personal.name}. Built with Next.js & Three.js.
        </p>
      </div>
    </footer>
  );
}

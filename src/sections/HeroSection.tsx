"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Sparkle } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { MagneticWrapper } from "@/components/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export function HeroSection() {
  const { personal, contact } = portfolioConfig;

  return (
    <section id="home" className="hero relative flex flex-col">
      <div className="intro-grid">
        <div className="portrait-frame">
          {personal.portraitPath && <Image src={personal.portraitPath} alt={personal.name} fill priority unoptimized
            sizes="(max-width: 767px) 85vw, 480px" className="object-cover object-top" />}
          <span className="portrait-pin"><MapPin size={16} /> {personal.location}</span>
          <Sparkle className="portrait-star" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </div>
        <div className="intro-copy">
          <div className="intro-top">
            <span>Hello, I’m</span>
            <a href="#contact"><span className="availability" />Open to internships</a>
          </div>
          <h1 className="intro-name" aria-label={personal.name}>
            {personal.name.split(" ").map(part => <span key={part}>{part}</span>)}
          </h1>
          <p className="intro-role">{personal.title}</p>
          <p className="max-w-[32em] leading-relaxed text-stone-300">
            I study computer science and AI in Pune. I build web apps that help salon owners run their business and students prepare for interviews.
          </p>
          <div className="intro-actions">
            <MagneticWrapper>
              <a href="#projects">View projects <ArrowDown size={17} /></a>
            </MagneticWrapper>
            <a href="#about">About me <ArrowUpRight size={17} /></a>
          </div>
          <div className="intro-socials">
          {contact.githubUrl && (
            <a className="social-link" href={contact.githubUrl} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="size-5" /> GitHub
            </a>
          )}
          {contact.linkedinUrl && (
            <a className="social-link" href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon className="size-5" /> LinkedIn
            </a>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}

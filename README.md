# Amit Dhayal — Interactive 3D Developer Portfolio

An immersive, production-ready 3D personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP + ScrollTrigger**, **Lenis Smooth Scroll**, and **Lucide React**.

## Architecture

- `src/config/portfolio.ts` — Centralized portfolio data (personal info, about, skills, projects, education, social links, contact, SEO).
- `src/scenes/` — Real-time WebGL 3D scenes (`ExperienceCanvas`, `HeroSculpture`, `NeuralField`, `SkillsOrbit3D`, `ProjectMockup3D`) with 3 adaptive quality tiers (`high`, `balanced`, `lightweight`) + `off` static atmospheric fallback.
- `src/sections/` — Semantic HTML sections (`HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `EducationSection`, `ResumeSection`, `ContactSection`).
- `src/app/projects/[slug]/page.tsx` — Dedicated case study pages for **TRIO The Posh — Salon Management System** and **AI Interview Platform**.
- `src/app/api/contact/route.ts` — Server-side validated contact endpoint with honeypot spam protection and Resend email delivery.
- `src/hooks/` — `useQualityMode` (WebGL & FPS adaptation, reduced-motion sync) and `useActiveSection`.

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customization

1. Edit `src/config/portfolio.ts` to update bio, skills, project links (`githubUrl`, `liveUrl`, `screenshots`), or education.
2. Add your resume PDF to `public/assets/Amit_Dhayal_Resume.pdf` and set `personal.resumePath: "/assets/Amit_Dhayal_Resume.pdf"`.
3. Add your portrait photo to `public/assets/portrait.webp` and set `personal.portraitPath: "/assets/portrait.webp"`.

## Environment Variables (Optional)

- `NEXT_PUBLIC_SITE_URL` — Production URL for canonical links, sitemap, and Open Graph metadata.
- `RESEND_API_KEY` — Resend API key for live contact form email delivery.
- `CONTACT_TO_EMAIL` — Destination email address for contact form submissions.
- `CONTACT_FROM_EMAIL` — Verified sender address for Resend.

## Vercel Deployment

1. Push this repository to GitHub (`dhayalamit`).
2. Import the project in [Vercel](https://vercel.com).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`).
4. Deploy.

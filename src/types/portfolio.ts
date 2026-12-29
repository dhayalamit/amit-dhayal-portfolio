export type QualityMode = "high" | "balanced" | "lightweight" | "off";

export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "ai-ml"
  | "tools";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  accentColor: string;
  items: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    deployment?: string;
  };
  authWorkflow?: string[];
  features: string[];
  contributions: string[];
  techStack: string[];
  screenshots: {
    src: string;
    alt: string;
    caption: string;
  }[];
  githubUrl: string | null;
  liveUrl: string | null;
  accentColor: string;
  mockupTheme: "salon" | "interview";
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  university: string;
  location: string;
  status: string;
  highlights: string[];
  coursework: string[];
}

export interface PortfolioConfig {
  personal: {
    name: string;
    monogram: string;
    title: string;
    tagline: string;
    location: string;
    interests: string[];
    portraitPath: string | null;
    resumePath: string | null;
  };
  about: {
    headline: string;
    paragraphs: string[];
    pillars: {
      title: string;
      description: string;
    }[];
  };
  skills: SkillCategory[];
  projects: ProjectCaseStudy[];
  education: EducationItem[];
  contact: {
    heading: string;
    email: string | null;
    githubUrl: string | null;
    linkedinUrl: string | null;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    keywords: string[];
  };
}


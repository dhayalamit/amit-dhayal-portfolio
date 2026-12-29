import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Centralized portfolio configuration for Amit Dhayal.
 * Update personal details, links, resume path, portrait, projects, and skills here
 * without modifying individual UI components.
 */
export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Amit Dhayal",
    monogram: "AD",
    title: "Full-Stack Developer & AI Enthusiast",
    tagline: "Building digital experiences. Engineering intelligent solutions.",
    location: "Pune, India",
    interests: [
      "Full-Stack Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Problem Solving",
    ],
    portraitPath: "/assets/amit-portrait.jpg",
    resumePath: null,
  },

  about: {
    headline: "From Pune, working across the stack.",
    paragraphs: [
      "I'm Amit Dhayal, a Computer Science and Artificial Intelligence student passionate about building scalable web applications, exploring intelligent technologies, and solving real-world problems through software.",
      "I enjoy working across the full development stack, from creating intuitive frontend experiences to developing backend systems and managing databases.",
      "Currently pursuing my B.Tech in Computer Science and Engineering (Artificial Intelligence) at Vedam School of Technology, Ajeenkya DY Patil University (Expected Graduation: 2029), I focus on turning complex operational and user workflows into clean, reliable software products—including freelance production delivery for TRIO The Posh Salon.",
    ],
    pillars: [
      {
        title: "Full-Stack Engineering",
        description:
          "Architecting responsive React interfaces paired with structured Node.js, Express.js, PostgreSQL, and MongoDB backends.",
      },
      {
        title: "AI & Machine Learning",
        description:
          "Exploring data analysis, statistical modeling, and machine learning fundamentals with Python, NumPy, Pandas, and Scikit-learn.",
      },
      {
        title: "Problem-Solving Mindset",
        description:
          "Approaching software challenges systematically—breaking down domain requirements into maintainable, tested, production-ready systems.",
      },
      {
        title: "Continuous Learning",
        description:
          "Building real-world products, competing in hackathons, and adopting modern web performance and security practices.",
      },
    ],
  },

  skills: [
    {
      id: "languages",
      label: "Programming Languages",
      shortLabel: "Languages",
      description:
        "Core languages for software engineering, algorithms, data analysis, and querying.",
      accentColor: "#ff9084",
      items: ["Java", "JavaScript", "Python", "SQL"],
    },
    {
      id: "frontend",
      label: "Frontend Development",
      shortLabel: "Frontend",
      description:
        "Modern component-driven interfaces, responsive layouts, and fast build tooling.",
      accentColor: "#ff66b4",
      items: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Vite"],
    },
    {
      id: "backend",
      label: "Backend Development",
      shortLabel: "Backend",
      description:
        "RESTful API design, server-side business logic, and token-based authentication.",
      accentColor: "#bc8cff",
      items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
    },
    {
      id: "databases",
      label: "Databases",
      shortLabel: "Databases",
      description:
        "Relational schema modeling and flexible document-oriented data storage.",
      accentColor: "#67e9df",
      items: ["MongoDB", "PostgreSQL"],
    },
    {
      id: "ai-ml",
      label: "Artificial Intelligence & ML",
      shortLabel: "AI & ML",
      description:
        "Numerical computing, data manipulation, visualization, and machine learning foundations.",
      accentColor: "#ffbd62",
      items: [
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Seaborn",
        "Machine Learning Fundamentals",
      ],
    },
    {
      id: "tools",
      label: "Tools & Platforms",
      shortLabel: "Tools",
      description:
        "Version control, developer environment, managed databases, and cloud deployment.",
      accentColor: "#87aaff",
      items: ["Git", "GitHub", "VS Code", "Vercel", "Railway", "Supabase"],
    },
  ],

  projects: [
    {
      slug: "trio-the-posh",
      index: "01",
      title: "Salon Management System",
      subtitle: "Appointments, billing and staff management",
      category: "Full-Stack Operations Platform",
      summary:
        "Salon owners can book appointments, bill clients and track staff attendance in one place.",
      overview:
        "This is a full-stack salon management platform built to centralize daily salon operations—combining appointment scheduling, billing and invoice generation, customer records, staff attendance, commission tracking, retail inventory, and expense reporting in one cohesive system.",
      problem:
        "Salons often rely on disconnected spreadsheets, paper registers, or fragmented tools to track appointments, staff commissions, retail stock, and daily expenses—leading to billing errors, inconsistent attendance records, and poor visibility into business performance.",
      solution:
        "Engineered a unified web application with a React.js and Tailwind CSS frontend connected to a Node.js and Express.js REST API backed by PostgreSQL on Supabase, deployed across Vercel and Railway for reliable day-to-day operations.",
      architecture: {
        frontend:
          "React.js and Tailwind CSS single-page interface organized around operational modules: dashboard analytics, appointments, billing, staff, inventory, and reports.",
        backend:
          "Node.js and Express.js REST API handling business logic for invoicing, commission calculations, attendance logs, and expense/inventory updates.",
        database:
          "PostgreSQL hosted on Supabase with relational tables linking customers, appointments, services, staff members, invoices, retail items, and expenses.",
        deployment:
          "Frontend hosted on Vercel with backend services deployed on Railway and database managed via Supabase.",
      },
      features: [
        "Business dashboard and analytics",
        "Appointment management",
        "Billing and invoice generation",
        "Customer management",
        "Staff management",
        "Attendance tracking",
        "Salary and commission management",
        "Services and pricing management",
        "Retail inventory management",
        "Expense tracking",
        "Business reports",
      ],
      contributions: [
        "Gathered client requirements as Freelance Full-Stack Web Developer for TRIO The Posh Salon (Sikar) to digitize manual salon workflows.",
        "Designed and implemented the full-stack application architecture using React.js, Node.js, Express.js, and PostgreSQL.",
        "Built end-to-end operational workflows for billing, attendance, salary/commission calculation, expense tracking, and reporting.",
        "Configured production deployment across Vercel, Railway, and Supabase with ongoing UI refinements based on daily business feedback.",
      ],
      techStack: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Supabase",
        "Railway",
        "Vercel",
      ],
      screenshots: [
        { src: "/assets/trio-login.webp", alt: "TRIO salon owner and staff sign-in portal", caption: "Sign in" },
        { src: "/assets/trio-dashboard.webp", alt: "TRIO dashboard with daily balances, visits and staff attendance", caption: "Owner dashboard" },
      ],
      githubUrl: "https://github.com/dhayalamit/salon-management",
      liveUrl: "https://salon-management-jade.vercel.app",
      accentColor: "#ffcd79",
      mockupTheme: "salon",
    },
    {
      slug: "ai-interview-platform",
      index: "02",
      title: "AI Interview Platform",
      subtitle: "Interview Experience & Question Hub",
      category: "Full-Stack Web Application",
      summary:
        "Students can share interview experiences and browse technical questions to prepare for interviews.",
      overview:
        "The AI Interview Platform enables candidates and developers to document, browse, and organize real interview experiences and technical questions in a structured, authenticated environment.",
      problem:
        "Interview preparation resources are frequently scattered across unorganized posts and forums, making it difficult for students and job seekers to find structured, searchable interview experiences and question sets.",
      solution:
        "Developed a full-stack web application using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB, featuring secure email/password authentication with bcrypt.js and JWT, Google Authentication, protected routes, and structured experience submission.",
      architecture: {
        frontend:
          "React.js and Tailwind CSS client application with protected route guards, authentication flows, and structured forms for submitting and browsing interview experiences.",
        backend:
          "Node.js and Express.js API server implementing JWT session verification, bcrypt.js password hashing, Google OAuth verification, and role-based access controls where implemented.",
        database:
          "MongoDB collections storing user accounts, authentication metadata, submitted interview experiences, and categorized interview questions.",
      },
      authWorkflow: [
        "User registers with email/password (hashed via bcrypt.js) or signs in with Google Authentication.",
        "Backend validates credentials and issues a signed JWT token.",
        "Protected routes verify the JWT on both client navigation and API middleware.",
        "Role-based authorization checks control access to protected management actions where implemented.",
      ],
      features: [
        "User registration",
        "User authentication",
        "Google sign-in",
        "Password encryption (bcrypt.js)",
        "Protected routes",
        "Interview experience submission",
        "Interview question management",
        "Role-based authentication where implemented",
        "Structured interview data storage",
      ],
      contributions: [
        "Implemented user registration and authentication flows with bcrypt.js password encryption, JWT tokens, and Google sign-in.",
        "Built protected routes and Express.js middleware for secure API access and role-based checks where implemented.",
        "Designed MongoDB schemas and API endpoints for submitting, organizing, and retrieving interview experiences and questions.",
        "Crafted a clean, responsive React.js and Tailwind CSS interface for reading and contributing interview data.",
      ],
      techStack: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "bcrypt.js",
        "Google Authentication",
      ],
      screenshots: [],
      githubUrl: null,
      liveUrl: null,
      accentColor: "#df90ff",
      mockupTheme: "interview",
    },
  ],

  education: [
    {
      id: "btech-cse-ai",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering (Artificial Intelligence)",
      institution: "Vedam School of Technology",
      university: "Ajeenkya DY Patil University",
      location: "Pune, India",
      status: "Expected Graduation: 2029",
      highlights: [
        "Specializing in Artificial Intelligence alongside core Computer Science and Software Engineering foundations.",
        "Operations Head — Cultural Club: Directed event logistics, cross-team coordination, and scheduling for campus initiatives.",
        "Hackathon Participant & Technical Club Member: Competed in university- and college-level hackathons, building and pitching prototypes under tight deadlines.",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (Java)",
        "Database Management Systems (SQL & NoSQL)",
        "Artificial Intelligence & Machine Learning Fundamentals",
        "Web Application Engineering",
        "Python for Data Science (NumPy, Pandas, Scikit-learn)",
      ],
    },
  ],

  contact: {
    heading: "Contact",
    email: "amitdhayal6138@gmail.com",
    githubUrl: "https://github.com/dhayalamit",
    linkedinUrl: "https://www.linkedin.com/in/amit-dhayal/",
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
    title: "Amit Dhayal — Full-Stack Developer & AI Enthusiast",
    description:
      "Interactive 3D portfolio of Amit Dhayal, a Computer Science and Artificial Intelligence student building scalable full-stack web applications and intelligent software solutions.",
    keywords: [
      "Amit Dhayal",
      "Full-Stack Developer",
      "AI Enthusiast",
      "Computer Science and Artificial Intelligence",
      "Vedam School of Technology",
      "Ajeenkya DY Patil University",
      "React Developer",
      "Next.js Portfolio",
      "Three.js Portfolio",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
    ],
  },
};

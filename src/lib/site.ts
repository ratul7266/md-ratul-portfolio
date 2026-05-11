export const site = {
  name: "Md Ratul",
  role: "Front-End Web Developer",
  tagline:
    "I design and develop high-performance frontend architecture using React and Next.js, with a strong focus on clean code, accessibility, and user experience.",
  location: "Dhaka, Bangladesh",
  email: "mdratul7266@gmail.com",
  resumePageHref: "/resume",
  resumePdfHref: null as string | null,
  socials: [
    { label: "GitHub", href: "https://github.com/ratul7266" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-ratul7266/" },
    { label: "X", href: "https://x.com/MDRaTul7266" },
  ],
  skills: [
    "HTML/CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "Tailwind CSS",
    "REST APIs",
    "Git/GitHub",
  ],
  projects: [
    {
      title: "SaaS Dashboard",
      type: "Full‑Stack",
      description:
        "Multi-tenant dashboard with auth, billing-ready structure, and a clean component system.",
      stack: ["Next.js", "PostgreSQL", "Prisma", "Tailwind"],
      href: "#",
      imageSrc: "/assets/project-dashboard.svg",
    },
    {
      title: "E‑Commerce Storefront",
      type: "Web App",
      description:
        "Fast product browsing, search, and checkout flow with a focus on UX and performance.",
      stack: ["React", "Node.js", "MongoDB"],
      href: "#",
      imageSrc: "/assets/project-store.svg",
    },
    {
      title: "Portfolio System",
      type: "Design + Dev",
      description:
        "A modular portfolio template you can extend with blogs, projects, and activity feeds.",
      stack: ["Next.js", "MDX (optional)"],
      href: "#",
      imageSrc: "/assets/project-portfolio.svg",
    },
  ],
} as const;

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  /** Short paragraph shown on the ID card */
  summary: string;
  description: string[];
  technologies: string[];
  logo?: string;
  website?: string;
}

export const experiences: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "SuperLink IT Services",
    location: "Bengaluru",
    period: "Jun 2026 — Present",
    summary:
      "Building and maintaining real-world web applications, REST APIs and CRM-based business platforms — integrating frontends with backend services and shipping database-driven modules for client projects.",
    description: [
      "Develop and maintain real-world web application features.",
      "Build backend modules and REST APIs.",
      "Integrate frontend applications with backend services.",
      "Work with business management and CRM-based platforms.",
      "Implement database-driven modules.",
      "Debug application issues and improve existing features.",
      "Participate in real project and client requirements.",
      "Collaborate on scalable business software solutions.",
    ],
    technologies: [
      "Node.js",
      "Express",
      "React",
      "TypeScript",
      "PostgreSQL",
      "REST APIs",
    ],
    logo: "/images/superlink-logo.png",
    website: "https://superlinkit.com/",
  },
];

// Portfolio data - centralized configuration
export const PORTFOLIO_DATA = {
  personal: {
    name: "Vinh Tran",
    title: "Full Stack Developer",
    description: "I build beautiful and functional web applications with modern technologies.",
    email: "vinh.tran@gmail.com",
    phone: "+84 3945773833",
    location: "Da Nang, Viet Nam",
  },
  socials: [
    {
      name: "GitHub",
      url: "https://github.com",
      icon: "github",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "linkedin",
    },
    {
      name: "Twitter",
      url: "https://twitter.com",
      icon: "twitter",
    },
  ],
  skills: [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Vercel"] },
  ],
  experience: [
    {
      id: 1,
      role: "Senior Developer",
      company: "Tech Corp",
      startDate: "2022",
      endDate: "Present",
      description: "Led team of 5 developers building scalable web applications.",
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "StartupXYZ",
      startDate: "2020",
      endDate: "2022",
      description: "Developed full-stack features using React and Node.js.",
    },
  ],
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern e-commerce platform with real-time inventory management.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://example.com",
      github: "https://github.com/example",
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management with real-time synchronization.",
      tags: ["Next.js", "PostgreSQL", "WebSocket"],
      link: "https://example.com",
      github: "https://github.com/example",
    },
    {
      id: 3,
      title: "AI Chat Assistant",
      description: "AI-powered chat assistant with context awareness.",
      tags: ["React", "OpenAI", "TypeScript"],
      link: "https://example.com",
      github: "https://github.com/example",
    },
  ],
  stats: [
    { label: "Projects Completed", value: "25+" },
    { label: "Years Experience", value: "5+" },
    { label: "Happy Clients", value: "50+" },
    { label: "Lines of Code", value: "100K+" },
  ],

  techStack: [
    {
      category: "Frontend",
      tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vue.js", "Shadcn UI", "Zustand"],
    },
    {
      category: "Backend",
      tech: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "GraphQL", "REST API", "Supabase"],
    },
    {
      category: "DevOps & Cloud",
      tech: ["Docker", "AWS", "Vercel", "GitHub Actions", "CI/CD", "Firebase", "Render", "Netlify"],
    },
    {
      category: "Tools & Platforms",
      tech: ["Git", "GitHub", "Figma", "VS Code", "Postman", "Linear", "Notion", "Stripe"],
    },
  ],

  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      content: "Outstanding work! The attention to detail and code quality exceeded our expectations.",
      avatar: "SJ",
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "CEO at StartupXYZ",
      content: "Delivered the project on time and with excellent communication throughout.",
      avatar: "MC",
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Design Lead at Creative Agency",
      content: "Perfect collaboration between design and development. Highly recommended!",
      avatar: "ED",
    },
  ],

  blog: [
    {
      id: 1,
      title: "Building Scalable Web Apps with Next.js",
      excerpt: "Learn best practices for structuring large-scale Next.js applications.",
      date: "Dec 2024",
      readTime: "8 min read",
      link: "#",
    },
    {
      id: 2,
      title: "TypeScript Tips for Developers",
      excerpt: "Advanced TypeScript patterns to level up your development skills.",
      date: "Nov 2024",
      readTime: "6 min read",
      link: "#",
    },
    {
      id: 3,
      title: "The Art of Clean Code",
      excerpt: "Practical strategies for writing maintainable and clean code.",
      date: "Oct 2024",
      readTime: "10 min read",
      link: "#",
    },
  ],
}

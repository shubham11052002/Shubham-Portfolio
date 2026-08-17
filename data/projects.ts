export type Project = {
  title: string;
  tagline: string;
  type: string;
  duration: string;
  description: string;
  features: string[];
  technologies: string[];
  achievements: string[];
  github: string;
  live: string | null; // null means "Not Deployed"
  image: string;
};

export const projects: Project[] = [
  {
    title: "Penora",
    tagline: "Blog Platform",
    type: "Self Project",
    duration: "Apr – Jun 2025",
    description:
      "A full-stack blogging platform with secure authentication, role-based access control and complete CRUD functionality.",
    features: [
      "Authentication",
      "Role-based access",
      "Blog CRUD",
      "100+ posts during testing",
      "JWT authentication",
      "Cloudinary integration",
      "Responsive UI",
      "Media management",
      "REST API integration",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Cloudinary",
    ],
    achievements: [
      "Improved image loading performance by 45%.",
      "Implemented secure authentication.",
      "Built responsive UI.",
      "Deployed using Render and Vercel.",
    ],
    github: "https://github.com/", // TODO: replace with real repo URL
    live: "https://example.com", // TODO: replace with real live demo URL
    image: "",
  },
  {
    title: "BookVault",
    tagline: "Book Management App",
    type: "Self Project",
    duration: "Jan – Feb 2025",
    description:
      "A full-stack book inventory and e-commerce-style management application.",
    features: [
      "Admin CRUD",
      "Book inventory management",
      "User browsing",
      "Cart flow",
      "Secure authentication",
      "JWT sessions",
      "Dynamic book management",
      "Responsive UI",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS", "JWT"],
    achievements: [
      "Managed 100+ book items during testing.",
      "Simulated an e-commerce shopping flow.",
      "Improved user interaction efficiency by 75%.",
    ],
    github: "https://github.com/", // TODO: replace with real repo URL
    live: null, // Not Deployed
    image: "",
  },
];

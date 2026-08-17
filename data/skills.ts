export type SkillCategory = {
  code: string;
  label: string;
  note: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    code: "FE",
    label: "Frontend",
    note: "Interfaces & client-side logic",
    skills: [
      "Next.js",
      "React.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "Radix UI",
      "Clerk",
    ],
  },
  {
    code: "BE",
    label: "Backend",
    note: "Services, data & auth",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "JWT"],
  },
  {
    code: "TL",
    label: "Tools & Platforms",
    note: "Workflow & deployment",
    skills: [
      "Git",
      "GitHub",
      "Cloudinary",
      "Postman",
      "Render",
      "Vercel",
      "Figma",
      "VS Code",
    ],
  },
];

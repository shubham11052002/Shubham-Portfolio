export type ExperienceModule = {
  name: string;
  points: string[];
};

export type Experience = {
  company: string;
  position: string;
  location: string;
  duration: string;
  techStack: string[];
  modules: ExperienceModule[];
};

export const experience: Experience[] = [
  {
    company: "TekAnthem",
    position: "Frontend Developer Intern",
    location: "Remote",
    duration: "October 2025 – Present",
    techStack: [
      "Next.js",
      "Figma",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "Radix UI",
    ],
    modules: [
      {
        name: "Payroll Tax Module",
        points: [
          "Developed the complete Payroll Tax Module covering Sections 80C, 80D, 80E, 80G, 80TTA, 80U and HRA (Let-Out).",
          "Implemented complete API integration for tax declaration and calculation flows.",
          "Built out functionality across both Admin and Employee panels.",
        ],
      },
      {
        name: "Proof of Investment (POI) Module",
        points: [
          "Built the POI module for Admin and Employee panels.",
          "Implemented submission, verification and approval workflows.",
          "Integrated supporting APIs and built the UI using shadcn/Radix-based components.",
        ],
      },
      {
        name: "Reports Module",
        points: [
          "Developed a dynamic Reports Module covering Employee Onboarding, Payroll Processing, Leave Insights, Reimbursements, Loans, LTA, Resignation Records and Payslip Access.",
          "Handled API integration and dynamic UI rendering for each report type.",
        ],
      },
      {
        name: "HRMS Module",
        points: [
          "Contributed to Interview Management and Offer Letter Release features.",
          "Maintained consistent UI architecture and API connectivity across modules.",
        ],
      },
    ],
  },
];

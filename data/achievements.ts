export type Achievement = {
  code: string;
  title: string;
  context: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    code: "AWD.01",
    title: "Top Project Recognition — 2025",
    context: "College Technical Showcase",
    description:
      "BookVault was recognized among leading projects for functionality, clean UI and practical usability.",
  },
  {
    code: "AWD.02",
    title: "Payroll & Reports Delivery",
    context: "Professional Achievement — TekAnthem",
    description:
      "Led frontend implementation of the Payroll Tax and Reports modules at TekAnthem, with complete API integration across Admin and Employee panels.",
  },
  {
    code: "AWD.03",
    title: "HRMS Contribution",
    context: "Professional Achievement — TekAnthem",
    description:
      "Delivered core HRMS functionality including Interview Management and Offer Letter Release workflows.",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science & Engineering",
  institution: "R.D. Engineering College, Duhai, Ghaziabad",
  duration: "2021 – 2025",
  cgpa: "7.04 / 10",
};

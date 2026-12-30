// To add a project, copy the object below into the array and give it a new slug.
// Its images go in public/projects/<slug>/ (see README.md).
export const categories = [
  "Web Development",
  "Mobile Applications",
  "Desktop Applications",
  "UI/UX Design",
  "Database Systems",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  name: string;
  fullTitle: string;
  summary: string;
  category: Category;
  platform: string;
  type: string;
  role: string;
  technologies: string[];
  repo: string;
  demo: string;
  features: string[];
  // Empty values show a "To be added" placeholder on the case study page.
  problem: string;
  solution: string;
  objectives: string[];
  architecture: string;
  design: string;
  process: string;
  learnings: string;
  contributors: { name: string; role: string }[];
};

export const projects: Project[] = [
  {
    slug: "konektado",
    name: "KONEKTADO",
    fullTitle:
      "A Mobile Barangay-Verified Digital Directory and Job-Matching for Community Skills and Service Accessibility.",
    summary:
      "Konektado is a mobile application designed to connect residents with local skilled workers and service providers through a barangay-verified digital directory and job-matching platform.",
    category: "Mobile Applications",
    platform: "Android",
    type: "Academic Capstone Project",
    role: "Student Developer / Capstone Team Member",
    technologies: [],
    repo: "",
    demo: "https://demo.konektado.app",
    features: [
      "Barangay-verified service provider profiles",
      "Digital directory of local skilled workers",
      "Search and service discovery",
      "Location-based service accessibility",
      "Job matching and applications",
      "Communication between clients and service providers",
      "Service provider information and verification",
    ],
    problem: "",
    solution: "",
    objectives: [],
    architecture: "",
    design: "",
    process: "",
    learnings: "",
    contributors: [{ name: "Aedrieu Constantino", role: "Student Developer" }],
  },
];

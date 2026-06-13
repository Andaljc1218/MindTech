export type Program = {
  id: string;
  title: string;
  description: string;
  duration: string;
  outcomes: string[];
  requirements: string[];
  certification: string;
  icon: string;
  featured?: boolean;
  bentoClass?: string;
};

export const programs: Program[] = [
  {
    id: "online-tutorial",
    title: "Online Tutorial Class",
    description:
      "Flexible, instructor-led online sessions covering foundational IT concepts with live support and recorded materials for self-paced review.",
    duration: "8–12 weeks",
    outcomes: [
      "Understand core IT fundamentals",
      "Complete hands-on virtual labs",
      "Build a portfolio-ready mini project",
    ],
    requirements: ["Basic computer literacy", "Stable internet connection"],
    certification: "MindTech Online Tutorial Certificate",
    icon: "Monitor",
    featured: true,
    bentoClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "computer-hardware",
    title: "Computer Hardware Servicing",
    description:
      "Hands-on training in PC assembly, troubleshooting, maintenance, and hardware diagnostics aligned with industry standards.",
    duration: "6 weeks",
    outcomes: [
      "Assemble and configure computer systems",
      "Diagnose and repair hardware faults",
      "Apply safety and ESD best practices",
    ],
    requirements: ["High school graduate or equivalent"],
    certification: "TESDA NC II – Computer Systems Servicing",
    icon: "Cpu",
    bentoClass: "md:col-span-1",
  },
  {
    id: "programming-fundamentals",
    title: "Programming Fundamentals",
    description:
      "Learn logic, algorithms, and programming basics using modern languages to build a strong foundation for software development.",
    duration: "10 weeks",
    outcomes: [
      "Write clean, structured code",
      "Apply problem-solving algorithms",
      "Build console and web mini applications",
    ],
    requirements: ["Basic math skills", "Willingness to practice daily"],
    certification: "MindTech Programming Fundamentals Certificate",
    icon: "Code2",
    bentoClass: "md:col-span-1",
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "Comprehensive networking training covering LAN/WAN setup, routing, switching, and network security fundamentals.",
    duration: "8 weeks",
    outcomes: [
      "Configure routers and switches",
      "Troubleshoot network connectivity",
      "Understand IP addressing and subnetting",
    ],
    requirements: ["Basic IT knowledge recommended"],
    certification: "MindTech Networking Certificate",
    icon: "Network",
    bentoClass: "md:col-span-1",
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Full-stack web development program covering HTML, CSS, JavaScript, and modern frameworks to build responsive web applications.",
    duration: "12 weeks",
    outcomes: [
      "Build responsive, accessible websites",
      "Develop dynamic web applications",
      "Deploy projects to production",
    ],
    requirements: ["Programming Fundamentals or equivalent experience"],
    certification: "MindTech Web Development Certificate",
    icon: "Globe",
    featured: true,
    bentoClass: "md:col-span-2",
  },
  {
    id: "internship",
    title: "Internship Programs",
    description:
      "On-the-job training placements with industry partners, giving students real workplace experience and mentorship.",
    duration: "3–6 months",
    outcomes: [
      "Gain real-world IT work experience",
      "Build professional networks",
      "Receive employer evaluation and feedback",
    ],
    requirements: [
      "Completed relevant MindTech program",
      "Pass skills assessment interview",
    ],
    certification: "OJT Completion Certificate + Partner Endorsement",
    icon: "Briefcase",
    bentoClass: "md:col-span-2",
  },
];

export const whyChooseItems = [
  {
    title: "Industry Experts",
    description: "Learn from certified professionals with years of real-world IT experience.",
    icon: "Award",
  },
  {
    title: "Hands-on Learning",
    description: "Practical labs and projects that mirror actual workplace scenarios.",
    icon: "Wrench",
  },
  {
    title: "Certification Programs",
    description: "Earn recognized credentials that boost your employability.",
    icon: "BadgeCheck",
  },
  {
    title: "Career Support",
    description: "Resume workshops, interview prep, and job placement assistance.",
    icon: "TrendingUp",
  },
  {
    title: "OJT Opportunities",
    description: "Partner with leading companies for on-the-job training placements.",
    icon: "Building2",
  },
  {
    title: "Modern Curriculum",
    description: "Up-to-date content aligned with current industry demands and trends.",
    icon: "Sparkles",
  },
] as const;

export type AccomplishmentCategory =
  | "graduations"
  | "trainings"
  | "seminars"
  | "competitions"
  | "community-outreach"
  | "awards";

export type Accomplishment = {
  id: string;
  title: string;
  description: string;
  category: AccomplishmentCategory;
  date: string;
  image: string;
  imageAlt: string;
};

export const accomplishmentCategories: {
  id: AccomplishmentCategory;
  label: string;
}[] = [
  { id: "graduations", label: "Graduations" },
  { id: "trainings", label: "Trainings" },
  { id: "seminars", label: "Seminars" },
  { id: "competitions", label: "Competitions" },
  { id: "community-outreach", label: "Community Outreach" },
  { id: "awards", label: "Awards" },
];

export const accomplishments: Accomplishment[] = [
  {
    id: "grad-2025",
    title: "Batch 2025 Graduation Ceremony",
    description:
      "Over 200 graduates celebrated completing their IT training programs with families and industry partners.",
    category: "graduations",
    date: "March 2025",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    imageAlt: "Graduates in caps and gowns celebrating at commencement",
  },
  {
    id: "workshop-cyber",
    title: "Cybersecurity Awareness Workshop",
    description:
      "Interactive workshop on cyber hygiene and security best practices for students and professionals.",
    category: "trainings",
    date: "January 2025",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    imageAlt: "Team collaborating during a cybersecurity workshop",
  },
  {
    id: "seminar-ai",
    title: "AI in the Workplace Seminar",
    description:
      "Industry leaders shared insights on artificial intelligence trends and career opportunities.",
    category: "seminars",
    date: "November 2024",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    imageAlt: "Speaker presenting at a technology seminar",
  },
  {
    id: "comp-hackathon",
    title: "Regional Hackathon Champions",
    description:
      "MindTech students won first place at the regional coding competition with an innovative health app.",
    category: "competitions",
    date: "September 2024",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    imageAlt: "Students coding during a hackathon competition",
  },
  {
    id: "outreach-rural",
    title: "Digital Literacy for Rural Schools",
    description:
      "Free computer literacy program delivered to underserved communities across three provinces.",
    category: "community-outreach",
    date: "July 2024",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    imageAlt: "Volunteers teaching computer skills in a community center",
  },
  {
    id: "award-excellence",
    title: "Training Excellence Award",
    description:
      "Recognized by the IT Association for outstanding contribution to IT education and workforce development.",
    category: "awards",
    date: "May 2024",
    image:
      "https://images.unsplash.com/photo-1567427017947-545f5f089387?w=800&q=80",
    imageAlt: "Award trophy on display at a recognition ceremony",
  },
  {
    id: "grad-2024",
    title: "Batch 2024 Recognition Program",
    description:
      "Annual recognition event honoring top performers and program completers across all tracks.",
    category: "graduations",
    date: "March 2024",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    imageAlt: "Students receiving recognition certificates on stage",
  },
  {
    id: "workshop-web",
    title: "Web Development Bootcamp",
    description:
      "Intensive 2-week bootcamp where participants built and deployed full-stack web applications.",
    category: "trainings",
    date: "February 2024",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    imageAlt: "Developer working on a laptop during a web development workshop",
  },
  {
    id: "partnership-signing",
    title: "Industry Partnership Signing",
    description:
      "Formalized partnerships with 15 new companies for OJT placements and graduate hiring pipelines.",
    category: "awards",
    date: "December 2023",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
    imageAlt: "Business partners signing a partnership agreement",
  },
];

export const homeAccomplishmentCards = [
  {
    title: "Recognition Programs",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    imageAlt: "Students receiving awards at recognition ceremony",
  },
  {
    title: "Graduation Events",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    imageAlt: "Graduation ceremony with proud graduates",
  },
  {
    title: "Workshops",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    imageAlt: "Interactive technology workshop in session",
  },
  {
    title: "Seminars",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    imageAlt: "Professional seminar with engaged audience",
  },
  {
    title: "Industry Partnerships",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80",
    imageAlt: "Industry partners collaborating with MindTech team",
  },
] as const;

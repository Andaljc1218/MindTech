export type GalleryCategory =
  | "workshops"
  | "graduation"
  | "training"
  | "ojt"
  | "events";

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
};

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "workshops", label: "Workshops" },
  { id: "graduation", label: "Graduation" },
  { id: "training", label: "Training" },
  { id: "ojt", label: "OJT" },
  { id: "events", label: "Events" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Web Development Workshop",
    category: "workshops",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    imageAlt: "Students learning web development in a workshop",
  },
  {
    id: "g2",
    title: "Batch 2025 Graduation",
    category: "graduation",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    imageAlt: "Graduates celebrating at commencement ceremony",
  },
  {
    id: "g3",
    title: "Networking Lab Session",
    category: "training",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    imageAlt: "Students configuring network equipment in lab",
  },
  {
    id: "g4",
    title: "OJT at Tech Company",
    category: "ojt",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
    imageAlt: "Interns collaborating at a tech company office",
  },
  {
    id: "g5",
    title: "Annual Tech Summit",
    category: "events",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    imageAlt: "Large technology event with keynote speaker",
  },
  {
    id: "g6",
    title: "Hardware Servicing Lab",
    category: "training",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
    imageAlt: "Students assembling computer hardware in lab",
  },
  {
    id: "g7",
    title: "Cybersecurity Workshop",
    category: "workshops",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    imageAlt: "Team exercise during cybersecurity workshop",
  },
  {
    id: "g8",
    title: "Recognition Night 2024",
    category: "graduation",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    imageAlt: "Students receiving awards at recognition night",
  },
  {
    id: "g9",
    title: "Industry Partner Meetup",
    category: "events",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80",
    imageAlt: "Networking event with industry partners",
  },
  {
    id: "g10",
    title: "OJT Orientation",
    category: "ojt",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
    imageAlt: "OJT orientation session with students and mentors",
  },
  {
    id: "g11",
    title: "Programming Bootcamp",
    category: "workshops",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
    imageAlt: "Intensive programming bootcamp in progress",
  },
  {
    id: "g12",
    title: "Community Outreach Event",
    category: "events",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    imageAlt: "Community digital literacy outreach program",
  },
];

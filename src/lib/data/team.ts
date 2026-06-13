export type TeamMember = {
  id: string;
  name: string;
  position: string;
  bio: string;
  skills: string[];
  linkedin: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const teamMembers: TeamMember[] = [
  {
    id: "ceo",
    name: "Maria Santos",
    position: "Chief Executive Officer",
    bio: "With over 15 years in IT education and workforce development, Maria leads MindTech's mission to bridge the skills gap in the Philippine tech industry.",
    skills: ["Strategic Leadership", "Education Policy", "Industry Relations"],
    linkedin: "https://linkedin.com/in/maria-santos",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    imageAlt: "Maria Santos, CEO of MindTech",
    featured: true,
  },
  {
    id: "coordinator",
    name: "James Rivera",
    position: "Program Coordinator",
    bio: "James oversees curriculum delivery and student success, ensuring every program meets industry standards and learner expectations.",
    skills: ["Curriculum Design", "Student Success", "Program Management"],
    linkedin: "https://linkedin.com/in/james-rivera",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    imageAlt: "James Rivera, Program Coordinator at MindTech",
    featured: true,
  },
  {
    id: "instructor-1",
    name: "Angela Cruz",
    position: "Senior IT Instructor",
    bio: "Angela specializes in web development and programming, bringing real-world project experience from her years as a software engineer.",
    skills: ["JavaScript", "React", "Node.js", "Python"],
    linkedin: "https://linkedin.com/in/angela-cruz",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    imageAlt: "Angela Cruz, Senior IT Instructor at MindTech",
    featured: true,
  },
  {
    id: "instructor-2",
    name: "Mark Dela Cruz",
    position: "Networking Instructor",
    bio: "Mark is a Cisco-certified trainer with extensive experience in enterprise network design, implementation, and security.",
    skills: ["Cisco", "Network Security", "Cloud Infrastructure"],
    linkedin: "https://linkedin.com/in/mark-delacruz",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    imageAlt: "Mark Dela Cruz, Networking Instructor at MindTech",
    featured: true,
  },
  {
    id: "tech-staff",
    name: "Patricia Lim",
    position: "Technical Support Lead",
    bio: "Patricia manages lab infrastructure and provides technical support, ensuring smooth learning experiences for all students.",
    skills: ["System Administration", "Hardware Support", "Lab Management"],
    linkedin: "https://linkedin.com/in/patricia-lim",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    imageAlt: "Patricia Lim, Technical Support Lead at MindTech",
    featured: true,
  },
  {
    id: "instructor-3",
    name: "Roberto Garcia",
    position: "Hardware Servicing Instructor",
    bio: "Roberto is TESDA-certified with a decade of experience in computer systems servicing and electronics repair.",
    skills: ["Hardware Repair", "TESDA NC II", "Electronics"],
    linkedin: "https://linkedin.com/in/roberto-garcia",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    imageAlt: "Roberto Garcia, Hardware Servicing Instructor at MindTech",
  },
];

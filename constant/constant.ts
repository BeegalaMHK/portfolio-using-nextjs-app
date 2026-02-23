import { BiBadge } from "react-icons/bi";
import { FaCodepen, FaReact } from "react-icons/fa";

export const NavLinks = [
  {
    id: 1,
    url: "#",
    label: "Home",
  },
  {
    id: 2,
    url: "#",
    label: "Services",
  },
  {
    id: 3,
    url: "#",
    label: "Resume",
  },
  {
    id: 4,
    url: "#",
    label: "Works",
  },
  {
    id: 5,
    url: "#",
    label: "Skills",
  },
  {
    id: 6,
    url: "#",
    label: "Testimonials",
  },
  {
    id: 7,
    url: "#",
    label: "Contact",
  },
];

export const servicesData = [
  {
    icon: "/images/s1.png",
    name: "UI & UX",
    description:
      "Designing interfaces that are intuitive, efficient, and enjoyable to use.",
  },
  {
    icon: "/images/s2.png",
    name: "Web & Mobile App",
    description:
      "Creating responsive and high-performing web and mobile applications.",
  },
  {
    icon: "/images/s3.png",
    name: "Design & Creative",
    description:
      "Delivering visually appealing and brand-focused creative designs.",
  },
  {
    icon: "/images/s4.png",
    name: "Development",
    description:
      "Building scalable, optimized, and maintainable software solutions.",
  },
];

export const workExperience = [
  {
    Icon: FaCodepen,
    role: "Solution Engineer",
  },
  {
    Icon: FaReact,
    role: "Software Developer",
  },
];

export const education = [
  {
    Icon: BiBadge,
    role: "Bachelor of Technology (B.Tech.)",
    date: "June 2018 - May 2022",
  },
  {
    Icon: FaReact,
    role: "Secondary School",
    date: "June 2017 - May 2018",
  },
  {
    Icon: FaReact,
    role: "High School",
    date: "2016",
  },
];

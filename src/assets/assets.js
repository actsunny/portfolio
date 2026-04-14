import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot,  } from 'react-icons/fa';

import profileImg from '../assets/profile.jpg.jpeg';
import projectImg1 from '../assets/project1.png';
import projectImg2 from '../assets/project2.jpg';
import projectImg3 from '../assets/project3.png';
import projectImg4 from '../assets/project4.avif';
import projectImg5 from '../assets/project5.avif';
import projectImg6 from '../assets/project6.avif';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React.js', 'Tailwindcss', 'Boostrap']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'NoSQL', 'MySQL', ]
  },
  {
    title: 'Mobile Development',
    icon: FaMobileAlt,
    description: 'Passionate about learning and building cross-platform mobile applications with modern tools.',
    tags: ['React Native', 'Flutter', 'Ionic', 'Swift']
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Interested in learning cloud technologies and deployment practices to better understand how modern applications are managed.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'POSTMAN', ]
  }
];



export const projects = [
  {
    title: "Chat App",
    description: "A real-time chat application with  messaging, accounts, and  notification.",
    image: projectImg1,
    tech: ["React", "Node", "Express","MongoDB", "Socket.IO"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "#",
    code: "#",
  },
  {
    title: "Task Management App",
    description: "A productivity application with drag-and-drop functionality and  updates Delete.",
    image: projectImg2,
    tech: ["React", "Node", "Express","MongoDB", "Tailwind", ],
    icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Restaurant App",
    description: "A clean and interactive restaurant app frontend for browsing food items.",
    image: projectImg3,
    tech: ["React", "Tailwind"],
    icons: [FaReact],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Note Keeper",
    description: "A clean and responsive app for managing daily notes and ideas.",
    image: projectImg5,
    tech: [ "React","Tailwind", "Node","Express", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase ],
    demo: "#",
    code: "#",
  },
  {
    title: "Clipboard",
    description: "A clean and responsive clipboard tool to copy text with one click.",
    image: projectImg6,
    tech: ["React",  "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  }
];


export const workData = [
  {
    role: "Frontend Developer (Personal Project)",
    company: "Portfolio Website",
    duration: "2026",
    description:
      "Developed a responsive portfolio website using React, Tailwind CSS, and Framer Motion to showcase my projects and skills.",
    color: "purple"
  },
  {
    role: "Full Stack Developer (Project)",
    company: "Chat Application",
    duration: "2026",
    description:
      "Built a real-time chat application using React, Node.js, Express, and MongoDB with features like instant messaging and user authentication.",
    color: "pink"
  },
  {
    role: "Full Stack Developer (Project)",
company: "Note Keeper App",
duration: "2026",
description:
  "Built a MERN stack note-taking application with features to create, update, and delete notes using React, Node.js, Express, and MongoDB.",
color: "blue"
  }
];
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SkillGroup, Achievement, Education } from "./types";

export const PERSONAL_INFO = {
  name: "Harsha Vardhan Bathi",
  shortName: "Harsha Bathi",
  title: "Undergrad at IIT Patna | MERN Stack Developer",
  tagline: "Tech enthusiast specializing in the MERN stack and actively exploring autonomous AI agents.",
  email: "harshabathi54@gmail.com",
  phone: "8309729957",
  github: "https://github.com/Harshabathi",
  linkedin: "https://www.linkedin.com/in/harshavardhan-bathi-95560b240/", // formatted robust path
  location: "Patna, India",
  bio: "I am a Tech Enthusiast and Full-Stack Developer at the Indian Institute of Technology Patna (IIT Patna) with a deep passion for building high-quality software systems. I specialize in the MERN stack (MongoDB, Express, React, Node.js) to craft robust, real-time web architectures. I actively solve algorithmic challenges, design clean responsive interfaces, and am deeply engrossed in exploring the frontier of autonomous AI agents."
};

export const EDUCATION_DATA: Education[] = [
  {
    institution: "Indian Institute of Technology Patna",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "Aug. 2024 – May 2028 (Expected)",
    grade: "CGPA: 8.64 (4th Sem)"
  },
  {
    institution: "Sri Chaitanya Junior College",
    degree: "Intermediate Education",
    duration: "Aug. 2022 – May 2024",
    grade: "Percentage: 94%"
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["C++", "C", "Java", "JavaScript", "TypeScript"]
  },
  {
    category: "Frameworks & Tools",
    skills: ["React", "Express.js", "Node.js", "Socket.io", "Bootstrap", "EJS", "Tailwind CSS"]
  },
  {
    category: "Databases & Core",
    skills: ["MongoDB", "MySQL", "Data Structures & Algorithms", "OOP (Object Oriented Programming)", "RESTful APIs"]
  },
  {
    category: "Tools & Environment",
    skills: ["Git & GitHub", "Linux", "Postman", "Matrix Operations", "Numerical Methods"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "aid-connect",
    title: "Aid-Connect",
    subtitle: "Real-time Disaster Relief Platform",
    duration: "June 2025 – July 2025",
    techStack: ["Node.js", "Express.js", "MongoDB", "Socket.io", "Passport.js", "Mapbox API"],
    bullets: [
      "Developed a full-stack disaster relief web application utilizing Node.js and Express to seamlessly connect aid donors with recipients in real-time.",
      "Engineered a secure authentication and session management system utilizing Passport.js, encrypting user credentials to mitigate session hijacking risks and ensure 100% data privacy.",
      "Integrated the Mapbox Geocoding API to convert user addresses into geographic coordinates, enabling a dynamic map interface for locating nearby aid resources.",
      "Implemented real-time, bi-directional chat functionality using WebSockets (Socket.io), enabling instant donor-recipient communication with <50ms latency during critical scenarios."
    ],
    githubUrl: "https://github.com/Harshabathi",
    liveUrl: "#"
  },
  {
    id: "wander-lust",
    title: "Wander Lust",
    subtitle: "Airbnb-Inspired Property Leasing Engine",
    duration: "April 2025 – May 2025",
    techStack: ["Node.js", "Express.js", "MongoDB", "RESTful API", "MVC Architecture"],
    bullets: [
      "Engineered an Airbnb-inspired property leasing platform, implementing an MVC architecture for a maintainable and scalable codebase.",
      "Designed a robust RESTful API with Node.js and Express to handle concurrent CRUD operations for property listings, decreasing data retrieval time by 30% through optimized MongoDB schema design.",
      "Implemented role-based authorization middleware to securely restrict listing modifications and deletions exclusively to verified property owners."
    ],
    githubUrl: "https://github.com/Harshabathi",
    liveUrl: "#"
  },
  {
    id: "heat-conduction",
    title: "2D Heat Conduction Engine",
    subtitle: "High-Performance Numerical Simulator",
    duration: "March 2026",
    techStack: ["C++", "Node.js", "REST API", "Numerical Methods", "Steady-State Physics"],
    bullets: [
      "Developed a high-performance computational engine in C++ to solve large-scale matrix operations, reducing computation time for 2D steady-state heat distributions by 40% compared to standard iterative methods.",
      "Architected a Node.js REST API backend to seamlessly process and serve complex C++ simulation data, efficiently handling up to 10,000+ data points per simulation cycle.",
      "Optimized numerical algorithms to minimize memory allocation and execution time when processing dense computational grids."
    ],
    githubUrl: "https://github.com/Harshabathi",
    liveUrl: "#"
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: "JEE Advanced 2024",
    metric: "Top 10%",
    description: "Secured a highly competitive rank among 200,000+ selected candidates nationwide."
  },
  {
    title: "JEE Main 2024",
    metric: "Top 2%",
    description: "Secured an elite national rank among over 1.5 million candidates."
  },
  {
    title: "Algorithmic Practice",
    metric: "300+ Solved",
    description: "Solved 300+ algorithmic and data structure questions across various high-profile coding platforms."
  }
];

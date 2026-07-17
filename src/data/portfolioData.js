// ============================================================
// portfolioData.js — Centralized configuration for Sunil Thakor's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Sunil Thakor",
  firstName: "Sunil",
  brandName: "Sunil Thakor",
  title: "Java Full Stack Developer",
  location: "Bangalore, Karnataka, India",
  phone: "+91 9510757105",
  emails: {
    primary: "suniltkr07@gmail.com",
  },
  summary:
    "Motivated Java Full Stack Developer with hands-on experience building scalable web applications using Java, Spring Boot, React.js, MySQL, and modern web technologies. Passionate about backend development, microservices, clean architecture, and creating scalable software solutions.",
  resumeUrl: "/Sunil_Thakor_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/Sunilthakor143",
  linkedin: "https://linkedin.com/in/thakor-sunil-b2010831b",
};

export const heroContent = {
  greeting: "Hi, I'm Sunil Thakor",
  titleHighlight: "Java Full Stack Developer",
  subtitle:
    "I build fast, scalable applications using Java, Spring Boot, React.js, and modern web technologies.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: `mailto:suniltkr07@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Sunil,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,`,
  },
  ctaResume: { text: "Download Resume", href: "/Sunil_Thakor_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Sunil Thakor</span>, a motivated Java Full Stack Developer based in Bangalore, India, passionate about building scalable web applications with clean architecture and modern tech stacks.`,
  techStack: ["Java", "Spring Boot", "React.js"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends with Spring Boot and responsive frontends with React.js using best practices and clean code.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 92 },
        { name: "JavaScript", level: 82 },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Spring Boot", level: 90 },
        { name: "Spring Framework", level: 85 },
        { name: "Spring Security", level: 80 },
        { name: "REST APIs", level: 92 },
        { name: "JPA / Hibernate", level: 82 },
        { name: "JWT Authentication", level: 80 },
        { name: "Microservices", level: 65 },
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", level: 90 },
        { name: "HTML5", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "CSS3", level: 82 },
        { name: "Bootstrap", level: 80 },
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", level: 90 },
        { name: "MongoDB", level: 80 },
        { name: "DynamoDB", level: 60 },
      ]
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Postman", level: 88 },
        { name: "VS Code", level: 92 },
        { name: "IntelliJ IDEA", level: 78 },
        { name: "Eclipse", level: 80 },
        { name: "Maven", level: 82 },
      ]
    },
    {
      title: "CS Concepts",
      skills: [
        { name: "OOP", level: 90 },
        { name: "MVC Architecture", level: 85 },
        { name: "Data Structures", level: 82 },
        { name: "Clean Architecture", level: 78 },
        { name: "Agile / Scrum", level: 75 },
      ]
    }
  ]
};

// Experience Data
export const internshipsList = [
  {
    organization: "Google Developers Group, Bengaluru",
    role: "Member",
    duration: "July 2026 – Present",
    type: "Community",
    logoKey: "google",
    skills: [
      "Community collaboration with developers",
      "Attending tech talks & workshops",
      "Networking with industry professionals",
      "Exploring Google technologies & best practices",
    ],
    tech: ["Google Cloud", "Android", "Firebase", "Web Technologies"]
  },
  {
    organization: "Ahmedabad Computer Education",
    role: "Full Stack Developer Intern",
    duration: "January 2025 – August 2025",
    type: "Internship",
    logoKey: "computer",
    skills: [
      "Developed REST APIs using Spring Boot",
      "Built responsive interfaces using React.js",
      "Integrated JWT Authentication",
      "Designed MySQL & MongoDB databases",
    ],
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "MongoDB", "Git"]
  },
];

// Soft Skills Data
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering problems into clean, logical, and modular solutions." },
  { name: "Quick Learner", icon: "🚀", desc: "Rapidly adopting new frameworks like Spring Boot, React.js, and modern cloud technologies." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively in agile teams, contributing to sprint planning and code reviews." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Adaptability", icon: "🌟", desc: "Seamlessly switching between backend and frontend development across different tech stacks." },
  { name: "Self-Motivated", icon: "🔥", desc: "Building full-stack applications from scratch independently with minimal guidance." },
  { name: "Detail-Oriented", icon: "🎯", desc: "Writing clean, well-documented code with attention to security, performance, and UX." },
  { name: "Time Management", icon: "⏰", desc: "Balancing M.Sc. studies, internship responsibilities, and personal development projects." },
];

export const projects = [
  {
    id: "cloudshare",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "CloudShare",
    description:
      "CloudShare — A secure file sharing SaaS platform that enables users to upload, manage, and share files with enterprise-grade security. Features include public & private file sharing, JWT-based authentication & authorization, premium subscription plans with Razorpay integration, and a fully responsive modern UI.",
    techTags: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Tailwind CSS",
      "Spring Security",
      "JWT",
      "Razorpay",
    ],
    links: {
      github: "https://github.com/Sunilthakor143/Cloud-Share-App",
      demo: "https://cloud-share-app-rho.vercel.app/",
    },
    isFlagship: true,
  },
  {
    id: "smart-banking",
    number: "02",
    badge: null,
    title: "Smart Banking System",
    description:
      "A comprehensive banking application with secure user authentication, account management, deposit & withdrawal operations, fund transfers, and a detailed transaction history — all powered by a secure REST API backend.",
    techTags: ["React.js", "Spring Boot", "Java", "MySQL", "REST API"],
    links: {
      github: "#",
    },
    isFlagship: false,
  },
  {
    id: "video-conferencing",
    number: "03",
    badge: null,
    title: "Video Conferencing Platform",
    description:
      "A real-time video conferencing platform supporting HD video calling, audio calling, screen sharing, and meeting rooms — built with WebRTC for peer-to-peer communication and Socket.IO for real-time signaling.",
    techTags: ["React.js", "Node.js", "Express.js", "WebRTC", "Socket.IO"],
    links: {
      github: "#",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Software Engineer Certificate",
      issuer: "HackerRank",
      icon: "💻",
    },
    {
      name: "Software Engineering Job Simulation",
      issuer: "Accenture (Forage)",
      icon: "💼",
    },
    {
      name: "Java (Basic)",
      issuer: "HackerRank",
      icon: "☕",
    },
    {
      name: "Spring Boot Fundamentals",
      issuer: "Great Learning",
      icon: "🌱",
    },
    {
      name: "REST API Development",
      issuer: "Simplilearn",
      icon: "🔗",
    },
  ],
  viewAllUrl: null,
};

export const education = {
  degree: "M.Sc. – Computer Application & IT",
  institution: "Hemchandracharya North Gujarat University",
  graduation: "2025",
  secondDegree: "B.Sc. – Computer Application & IT",
  secondInstitution: "Hemchandracharya North Gujarat University",
  secondGraduation: "2023",
  twelfth: "12th – GSEB",
  tenth: "10th – GSEB",
};

export const footerContent = {
  taglines: [
    "Java Full Stack Development",
    "Spring Boot · React.js · MySQL",
    "Scalable Web Applications",
  ],
  credential: "M.Sc. Computer Application & IT",
  copyright: `© ${new Date().getFullYear()} Sunil Thakor | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

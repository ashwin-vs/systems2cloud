import { Clock, Briefcase, Code, Database, FileCode, ArrowRight, Star, Calendar, Users, Target } from "lucide-react";
import react from '../assets/react.png'
import javascript from '../assets/javascript.jpg';
import node from '../assets/node.jpg';
import live from '../assets/live_project.jpg';
import jde from '../assets/jdedwards2.jpg';
import project from '../assets/project_based.jpg';





export const internshipPrograms = [
  {
    id: "live-project",
    title: "Live Project Internship",
    duration: "6 Months",
    description: "Work on real-time enterprise projects with structured mentoring and industry-aligned workflows.",
    icon: <Briefcase size={26} />,
    image: live,
    features: [
      "Real-time enterprise projects",
      "Structured mentoring sessions",
      "Industry-standard workflows",
      "Agile development practices",
      "Client interaction experience",
      "Code review & feedback"
    ],
    level: "Advanced",
    spots: "Limited spots",
    curriculum: [
      "Week 1-2: Project Onboarding & Requirements Analysis",
      "Week 3-8: Sprint Planning & Development Cycles",
      "Week 9-12: Testing & Quality Assurance",
      "Week 13-16: Deployment & Documentation",
      "Week 17-20: Performance Optimization",
      "Week 21-24: Project Handover & Review"
    ],
    outcomes: [
      "Certificate of Live Project Completion",
      "Professional portfolio project",
      "Mentorship completion letter",
      "Performance evaluation report",
      "Industry networking opportunities",
      "Job referral support"
    ],
    prerequisites: [
      "Intermediate programming knowledge",
      "Basic understanding of web technologies",
      "Commitment to 25+ hours/week",
      "Own laptop with development setup",
      "Strong problem-solving mindset",
      "Good communication skills"
    ],
    techStack: ["React", "Node.js", "MongoDB", "Git", "Docker", "AWS", "Express.js", "JWT"],
    benefits: [
      "Direct client project experience",
      "Stipend based on performance",
      "Flexible working hours",
      "Career guidance sessions",
      "LinkedIn profile optimization",
      "Interview preparation",
      "Resume building workshop"
    ],
    highlights: [
      "Work on actual client projects",
      "Learn industry best practices",
      "Get professional code reviews",
      "Build enterprise-grade applications",
      "Network with industry professionals"
    ]
  },
  {
    id: "react",
    title: "React Internship",
    duration: "2 – 4 Months",
    description: "Build modern, scalable user interfaces using React, Tailwind CSS, and real-world project practices.",
    icon: <Code size={26} />,
    image: react,
    features: [
      "React fundamentals & advanced concepts",
      "Tailwind CSS for styling",
      "Real-world project development",
      "Portfolio building",
      "State management with Redux",
      "Component library development"
    ],
    level: "Intermediate",
    spots: "Open enrollment",
    curriculum: [
      "Week 1-2: React Fundamentals & JSX",
      "Week 3-4: Components & Props Deep Dive",
      "Week 5-6: State Management & Hooks",
      "Week 7-8: Routing & Navigation",
      "Week 9-10: API Integration & Authentication",
      "Week 11-12: Project Development & Deployment"
    ],
    outcomes: [
      "React Developer Certificate",
      "3+ portfolio projects",
      "GitHub repository with clean code",
      "Deployed live projects",
      "Code review feedback",
      "Technical interview preparation"
    ],
    prerequisites: [
      "JavaScript fundamentals",
      "Basic HTML/CSS knowledge",
      "Willingness to learn",
      "Consistent practice time",
      "Problem-solving attitude",
      "Basic understanding of ES6+"
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "React Router", "Context API", "Vite", "Redux", "Axios"],
    benefits: [
      "Hands-on coding exercises",
      "Weekly code reviews",
      "Project-based learning",
      "Community support",
      "Career path guidance",
      "Mock technical interviews",
      "Portfolio review sessions"
    ],
    highlights: [
      "Master modern React patterns",
      "Build responsive web applications",
      "Learn professional development workflow",
      "Create reusable component libraries",
      "Deploy applications to production"
    ]
  },
  {
    id: "node",
    title: "Node.js Internship",
    duration: "2 – 3 Months",
    description: "Develop backend applications using Node.js, REST APIs, authentication, and database integration.",
    icon: <Database size={26} />,
    image: node,
    features: [
      "Backend development with Node.js",
      "REST API design & implementation",
      "Authentication & authorization",
      "Database integration",
      "Performance optimization",
      "Error handling & logging"
    ],
    level: "Intermediate",
    spots: "Open enrollment",
    curriculum: [
      "Week 1-2: Node.js Fundamentals & Modules",
      "Week 3-4: Express.js & Middleware",
      "Week 5-6: REST API Development",
      "Week 7-8: Database Integration (MongoDB/PostgreSQL)",
      "Week 9-10: Authentication & Security",
      "Week 11-12: Deployment & Monitoring"
    ],
    outcomes: [
      "Node.js Backend Developer Certificate",
      "Production-ready API projects",
      "Database design experience",
      "Authentication implementation skills",
      "Deployment expertise",
      "Performance optimization knowledge"
    ],
    prerequisites: [
      "JavaScript proficiency",
      "Basic understanding of HTTP",
      "Command line familiarity",
      "Database basics",
      "Logical thinking ability",
      "Basic understanding of APIs"
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "JWT", "PostgreSQL", "Redis", "Mongoose", "Postman"],
    benefits: [
      "Real-world API development",
      "Database design guidance",
      "Security best practices",
      "Performance testing",
      "Cloud deployment training",
      "Industry project exposure",
      "API documentation skills"
    ],
    highlights: [
      "Build scalable backend systems",
      "Implement secure authentication",
      "Design efficient database schemas",
      "Learn deployment strategies",
      "Master API testing techniques"
    ]
  },
  {
    id: "project_based",
    title: "Project-Based Internship",
    duration: "4 – 8 Weeks",
    description: "Short-term, outcome-driven internship focused on delivering a complete working project.",
    icon: <FileCode size={26} />,
    image: project,
    features: [
      "Short-term intensive learning",
      "Complete project development",
      "Outcome-focused approach",
      "Mentor-guided development",
      "Rapid skill acquisition",
      "Project management basics"
    ],
    level: "Beginner",
    spots: "Open enrollment",
    curriculum: [
      "Week 1: Project Planning & Setup",
      "Week 2: Core Development Phase",
      "Week 3: Testing & Debugging",
      "Week 4: Deployment & Documentation",
      "Week 5-8: Advanced Features (Extended option)"
    ],
    outcomes: [
      "Project Completion Certificate",
      "Working project for portfolio",
      "Development workflow experience",
      "Problem-solving skills",
      "Time management practice",
      "Team collaboration experience"
    ],
    prerequisites: [
      "Basic programming understanding",
      "Eagerness to learn",
      "Commitment to complete project",
      "Time management skills",
      "Attention to detail",
      "Basic computer literacy"
    ],
    techStack: ["HTML/CSS", "JavaScript", "Git", "Basic API", "Responsive Design", "Bootstrap", "GitHub Pages"],
    benefits: [
      "Quick project completion",
      "Beginner-friendly approach",
      "Step-by-step guidance",
      "Instant feedback loop",
      "Portfolio building",
      "Confidence building",
      "Foundation for advanced learning"
    ],
    highlights: [
      "Complete a project from start to finish",
      "Learn practical development skills",
      "Build confidence in coding abilities",
      "Create portfolio-ready work",
      "Understand project lifecycle"
    ]
  },
  {
    id: "jd_edwards",
    title: "JD Edwards (JDE) Internship",
    duration: "3 – 6 Months",
    description: "Enterprise ERP training covering JDE fundamentals, business processes, and real implementation exposure.",
    icon: <Database size={26} />,
    image: jde,
    features: [
      "ERP fundamentals with JDE",
      "Business process mapping",
      "Real implementation exposure",
      "Customization & configuration",
      "Enterprise solution design",
      "System integration basics"
    ],
    level: "Advanced",
    spots: "Limited spots",
    curriculum: [
      "Month 1: JDE Fundamentals & Navigation",
      "Month 2: Business Process Configuration",
      "Month 3: Customization & Integration",
      "Month 4: Testing & Quality Assurance",
      "Month 5: Implementation Planning",
      "Month 6: Go-live & Support"
    ],
    outcomes: [
      "JDE Implementation Specialist Certificate",
      "Business process documentation",
      "Configuration experience",
      "ERP implementation knowledge",
      "Client requirement analysis skills",
      "Enterprise solution design capability"
    ],
    prerequisites: [
      "Understanding of business processes",
      "Basic database knowledge",
      "Analytical thinking",
      "Attention to detail",
      "Good communication skills",
      "Interest in enterprise systems"
    ],
    techStack: ["JD Edwards", "Oracle Database", "Business Process Modeling", "ERP Configuration", "SQL", "Excel", "Flowcharts"],
    benefits: [
      "Enterprise ERP exposure",
      "Business process knowledge",
      "Industry-standard certification",
      "Client interaction experience",
      "High-demand skill development",
      "Placement assistance",
      "Networking in ERP community"
    ],
    highlights: [
      "Learn enterprise-level ERP system",
      "Understand business process automation",
      "Gain implementation experience",
      "Master configuration skills",
      "Prepare for ERP consultant roles"
    ]
  },
  {
    id: "javascript",
    title: "JavaScript Internship",
    duration: "4 – 6 Weeks",
    description: "Strengthen core JavaScript concepts including ES6+, async programming, and browser fundamentals.",
    icon: <Code size={26} />,
    image: javascript,
    features: [
      "Core JS concepts mastery",
      "ES6+ modern features",
      "Async programming patterns",
      "Browser fundamentals",
      "DOM manipulation skills",
      "Debugging techniques"
    ],
    level: "Beginner",
    spots: "Open enrollment",
    curriculum: [
      "Week 1: JavaScript Basics & Syntax",
      "Week 2: Functions & Scope",
      "Week 3: Arrays & Objects",
      "Week 4: ES6+ Features",
      "Week 5: Async Programming",
      "Week 6: DOM Manipulation & Projects"
    ],
    outcomes: [
      "JavaScript Fundamentals Certificate",
      "Strong programming foundation",
      "Modern JS features knowledge",
      "Problem-solving with code",
      "Browser API understanding",
      "Ready for framework learning"
    ],
    prerequisites: [
      "Basic computer literacy",
      "Logical thinking ability",
      "Willingness to practice daily",
      "No prior coding experience needed",
      "Curiosity to learn",
      "Basic understanding of HTML"
    ],
    techStack: ["JavaScript ES6+", "HTML5", "CSS3", "Browser APIs", "Git Basics", "VS Code", "Chrome DevTools"],
    benefits: [
      "Strong foundation building",
      "Daily coding practice",
      "One-on-one doubt clearing",
      "Project-based assessments",
      "Community learning",
      "Pathway to advanced courses",
      "Interactive coding sessions"
    ],
    highlights: [
      "Master JavaScript fundamentals",
      "Learn modern ES6+ features",
      "Build interactive web pages",
      "Understand async programming",
      "Develop problem-solving skills"
    ]
  }
];
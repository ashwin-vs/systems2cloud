// data/servicesData.js
import handshake from '../assets/Handshake.jpg';
import Meeting1 from '../assets/Meeting1.jpg';
import Meeting2 from '../assets/Meeting2.jpg';

export const servicesData = [
  {
    id: "netsuite-erp",
    title: "NetSuite Cloud ERP",
    category: "ERP Implementation",
    description: "End-to-end NetSuite cloud ERP implementation designed to streamline enterprise operations and improve business visibility.",
    image: handshake,
    overview: "NetSuite is the world's #1 cloud ERP solution, providing businesses with a unified system to manage their financials, operations, and customer relationships. Our implementation services ensure a smooth transition to the cloud with maximum ROI.",
    features: [
      "Financial Management & Accounting",
      "Order & Inventory Management",
      "CRM & Customer Service",
      "E-commerce Integration",
      "Analytics & Reporting",
      "Custom Module Development"
    ],
    benefits: [
      "Real-time business visibility",
      "Reduced IT costs by 30-40%",
      "Improved operational efficiency",
      "Scalable for business growth",
      "Automated workflows",
      "Mobile access to business data"
    ],
    process: [
      "Discovery & Requirements Analysis",
      "System Configuration & Customization",
      "Data Migration & Integration",
      "User Training & Testing",
      "Go-Live & Support",
      "Post-Implementation Optimization"
    ],
    technologies: ["NetSuite", "SuiteScript", "SuiteFlow", "SuiteAnalytics", "REST/SOAP APIs", "JavaScript"],
    deliverables: [
      "Customized NetSuite instance",
      "Integration with existing systems",
      "User training materials",
      "Technical documentation",
      "Support SLA agreement",
      "Performance optimization report"
    ]
  },
  {
    id: "jd-edwards",
    title: "JD Edwards Implementation",
    category: "ERP Implementation",
    description: "Comprehensive JD Edwards ERP implementations with custom modules, integrations, and business process optimization.",
    image: Meeting1,
    overview: "JD Edwards EnterpriseOne is a comprehensive ERP solution that provides deep industry-specific functionality for manufacturing, distribution, construction, and other industries. We specialize in implementing JDE solutions that align with your unique business processes.",
    features: [
      "Financial Management Suite",
      "Supply Chain Management",
      "Manufacturing Operations",
      "Project Management",
      "Asset Lifecycle Management",
      "Real Estate Management"
    ],
    benefits: [
      "Industry-specific best practices",
      "Flexible deployment options",
      "Comprehensive business intelligence",
      "Global business management",
      "Regulatory compliance",
      "Enhanced decision-making"
    ],
    process: [
      "Business Process Mapping",
      "System Architecture Design",
      "Customization & Development",
      "Data Conversion Strategy",
      "Testing & Quality Assurance",
      "Deployment & Knowledge Transfer"
    ],
    technologies: ["JD Edwards", "Oracle Database", "IBM iSeries", "BSSV", "C Business Functions", "SQL"],
    deliverables: [
      "Customized JDE modules",
      "Business process documentation",
      "Integration interfaces",
      "User acceptance testing plan",
      "Training program",
      "Support & maintenance plan"
    ]
  },
  {
    id: "erp-customization",
    title: "ERP Customization & Support",
    category: "System Enhancement",
    description: "Advanced ERP enhancements, reporting, and performance optimization to improve system usability and efficiency.",
    image: Meeting2,
    overview: "Maximize the value of your existing ERP investment through strategic customization, optimization, and ongoing support. We help businesses adapt their ERP systems to evolving needs while maintaining system integrity and performance.",
    features: [
      "Custom Report Development",
      "Workflow Automation",
      "System Integration",
      "Performance Tuning",
      "Security Enhancement",
      "Mobile Access Development"
    ],
    benefits: [
      "Extended system functionality",
      "Improved user productivity",
      "Enhanced system performance",
      "Better data insights",
      "Reduced manual processes",
      "Increased ROI on ERP investment"
    ],
    process: [
      "System Assessment & Analysis",
      "Requirements Gathering",
      "Solution Design & Development",
      "Testing & Quality Assurance",
      "Deployment & Training",
      "Ongoing Support & Maintenance"
    ],
    technologies: ["Oracle Forms", "PL/SQL", "BI Publisher", "Oracle ADF", "REST APIs", "Java"],
    deliverables: [
      "Custom development documentation",
      "Performance optimization report",
      "Integration specifications",
      "Training materials",
      "Support knowledge base",
      "System health monitoring"
    ]
  },
  {
    id: "corporate-training",
    title: "Corporate Training Programs",
    category: "Professional Development",
    description: "Comprehensive corporate training solutions designed to upskill teams in enterprise technologies, automation, cloud platforms, AI, and business applications.",
    image: Meeting2,
    overview: "Empower your workforce with industry-focused corporate training programs tailored for modern enterprises. Our expert-led sessions combine practical knowledge, real-world use cases, and hands-on learning to help organizations improve productivity, innovation, and technical excellence.",

    features: [
      "CNC Training",
      "Orchestrator Training",
      "ServiceNow Trainings",
      "SAP Trainings",
      "Microsoft Trainings",
      "AI Training"
    ],

    benefits: [
      "Enhanced employee productivity",
      "Improved technical expertise",
      "Faster digital transformation adoption",
      "Hands-on practical learning",
      "Industry-relevant skill development",
      "Increased organizational efficiency"
    ],

    process: [
      "Training Needs Assessment",
      "Curriculum Planning",
      "Customized Training Delivery",
      "Hands-on Workshops & Labs",
      "Assessment & Certification",
      "Post-Training Support"
    ],

    technologies: [
      "JD Edwards CNC",
      "JD Edwards Orchestrator",
      "ServiceNow",
      "SAP",
      "Microsoft Azure",
      "Microsoft 365",
      "Power Platform",
      "Artificial Intelligence",
      "Machine Learning"
    ],

    deliverables: [
      "Training materials & documentation",
      "Hands-on lab exercises",
      "Recorded training sessions",
      "Skill assessment reports",
      "Completion certificates",
      "Post-training support resources"
    ]
  }
];
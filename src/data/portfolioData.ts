export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  metrics: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  accentColor: string;
  badge: string;
  date: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
  badge: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl: string;
  category: string;
  color: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  suffix?: string;
  description: string;
  highlight: string;
  year: string;
  iconName: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
  highlights: string[];
  icon: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: {
    name: string;
    level: string;
    category: string;
    icon: string;
    color: string;
  }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Surisetti Harshitha",
    fullName: "Surisetti Harshitha",
    title: "AI Developer & Data Scientist",
    roleTitles: [
      "AI Developer",
      "Data Scientist",
      "Cloud Enthusiast",
      "GenAI Explorer",
      "ML Engineer"
    ],
    tagline: "Engineering intelligent AI health models, scalable Azure cloud infrastructure, and generative copilots with high precision.",
    bio: [
      "I am an AI Developer and Data Scientist passionate about architecting end-to-end intelligent systems. From engineering Random Forest health risk predictors on AWS Lambda with SHAP explainability to orchestrating secure cloud infrastructure on Microsoft Azure, I bridge cutting-edge AI modeling with production-grade engineering.",
      "With hands-on experience in PySpark, Azure Databricks, Delta Lake, LLMs, and Prompt Engineering with the Gemini API, I specialize in transforming complex datasets into actionable, high-impact intelligent software solutions."
    ],
    avatarUrl: "/harshitha-photo.jpg",
    resumeUrl: "/Harshitha_Surisetti_Resume.pdf",
    altResumeUrl: "/Navya_Ramani_Resume.pdf",
    location: "Andhra Pradesh, India",
    email: "harshithasurisetti6@gmail.com",
    phone: "+91 9347202581",
    socialLinks: {
      github: "https://github.com/harshithasurisetti6-ops",
      linkedin: "https://www.linkedin.com/in/harshitha-surisetti",
      email: "mailto:harshithasurisetti6@gmail.com"
    },
    status: "Available for High-Impact AI & Cloud Engineering Opportunities",
  },

  stats: [
    { label: "Production Projects", value: 3, suffix: "+", description: "AI, Cloud & Full-Stack" },
    { label: "B.Tech CGPA", value: 5.2, suffix: " / 10", description: "LPU Computer Science" },
    { label: "Certifications", value: 3, suffix: "+", description: "Oracle, Microsoft & HackerRank" },
    { label: "Core Skills", value: 25, suffix: "+", description: "AI, Cloud, ML & Data Eng" },
  ],

  about: {
    objective: "To design and deploy transformative AI systems, resilient data pipelines, and scalable cloud architectures that solve pressing real-world challenges while pushing the frontiers of applied machine learning.",
    strengths: [
      {
        title: "Adaptability & Rapid Learning",
        description: "Quickly grasps new AI paradigms, framework updates, and cloud tooling to execute projects swiftly."
      },
      {
        title: "Team Collaboration & Communication",
        description: "Proven experience working in cross-functional teams, translating business goals into robust data pipelines."
      },
      {
        title: "End-to-End Problem Solving",
        description: "Manages full lifecycle from data cleaning & feature engineering to AWS Lambda & Azure VM deployment."
      },
      {
        title: "Effective Time Management",
        description: "Consistently delivers production milestones and validates system logic with high precision."
      }
    ],
    interests: [
      "Generative AI & LLMs (Prompt Engineering, AI Agents)",
      "Explainable AI (SHAP & Interpretability)",
      "Cloud Infrastructure & Virtual Networks (Azure & AWS)",
      "Big Data Lakehouses (PySpark & Delta Lake)",
      "Serverless Machine Learning (AWS Lambda & EC2)"
    ],
    futureGoals: "Aiming to build scalable autonomous AI systems, engineer enterprise cloud data platforms, and deliver state-of-the-art GenAI applications that create immense user value."
  },

  skillsCategories: [
    {
      id: "all",
      name: "All Technologies",
      description: "Complete technical arsenal extracted from resume"
    },
    {
      id: "languages",
      name: "Programming Languages",
      description: "Core programming and algorithmic languages",
      skills: [
        { name: "Python", level: "Expert", category: "languages", icon: "Code2", color: "#3776AB" },
        { name: "Java", level: "Proficient", category: "languages", icon: "Coffee", color: "#ED8B00" },
        { name: "JavaScript", level: "Proficient", category: "languages", icon: "FileCode", color: "#F7DF1E" },
        { name: "SQL", level: "Advanced", category: "languages", icon: "Database", color: "#336791" },
        { name: "C", level: "Proficient", category: "languages", icon: "Cpu", color: "#A8B9CC" },
        { name: "C++", level: "Proficient", category: "languages", icon: "Boxes", color: "#00599C" },
      ]
    },
    {
      id: "ai-ml",
      name: "AI & Machine Learning",
      description: "Supervised models, deep learning & explainability",
      skills: [
        { name: "Supervised ML", level: "Advanced", category: "ai-ml", icon: "BrainCircuit", color: "#00f0ff" },
        { name: "XGBoost", level: "Advanced", category: "ai-ml", icon: "Zap", color: "#339933" },
        { name: "LSTM Networks", level: "Proficient", category: "ai-ml", icon: "Network", color: "#a855f7" },
        { name: "Scikit-Learn", level: "Advanced", category: "ai-ml", icon: "BrainCircuit", color: "#F7931E" },
        { name: "PyTorch", level: "Proficient", category: "ai-ml", icon: "Flame", color: "#EE4C2C" },
        { name: "TensorFlow", level: "Proficient", category: "ai-ml", icon: "Activity", color: "#FF6F00" },
        { name: "SHAP Explainability", level: "Advanced", category: "ai-ml", icon: "Eye", color: "#FF007F" },
      ]
    },
    {
      id: "genai",
      name: "Generative AI",
      description: "Large Language Models & intelligent agents",
      skills: [
        { name: "LLMs", level: "Advanced", category: "genai", icon: "Sparkles", color: "#a855f7" },
        { name: "Prompt Engineering", level: "Expert", category: "genai", icon: "Sparkles", color: "#00f0ff" },
        { name: "AI Agents", level: "Advanced", category: "genai", icon: "Bot", color: "#ec4899" },
        { name: "Google Gemini API", level: "Advanced", category: "genai", icon: "Sparkles", color: "#4285F4" },
      ]
    },
    {
      id: "cloud",
      name: "Cloud Platforms",
      description: "Microsoft Azure and Amazon Web Services",
      skills: [
        { name: "Azure (ADF)", level: "Advanced", category: "cloud", icon: "Factory", color: "#008AD7" },
        { name: "Azure Databricks", level: "Proficient", category: "cloud", icon: "Boxes", color: "#0078D4" },
        { name: "Azure ML & Storage", level: "Advanced", category: "cloud", icon: "HardDrive", color: "#00A4EF" },
        { name: "AWS EC2", level: "Advanced", category: "cloud", icon: "Cloud", color: "#FF9900" },
        { name: "AWS Lambda", level: "Advanced", category: "cloud", icon: "Zap", color: "#FF9900" },
        { name: "AWS S3", level: "Proficient", category: "cloud", icon: "HardDrive", color: "#569A31" },
      ]
    },
    {
      id: "data-engineering",
      name: "Data Engineering",
      description: "Distributed pipelines and lakehouses",
      skills: [
        { name: "PySpark", level: "Advanced", category: "data-engineering", icon: "Flame", color: "#E25A1C" },
        { name: "ETL Pipelines", level: "Advanced", category: "data-engineering", icon: "Workflow", color: "#00f0ff" },
        { name: "Delta Lake", level: "Proficient", category: "data-engineering", icon: "Layers", color: "#00A4EF" },
        { name: "Power BI", level: "Advanced", category: "data-engineering", icon: "BarChart3", color: "#F2C811" },
      ]
    },
    {
      id: "tools",
      name: "Tools & DevOps",
      description: "Development, containers and IDEs",
      skills: [
        { name: "Git / GitHub", level: "Expert", category: "tools", icon: "GitBranch", color: "#F05032" },
        { name: "Docker", level: "Proficient", category: "tools", icon: "Container", color: "#2496ED" },
        { name: "VS Code", level: "Expert", category: "tools", icon: "Terminal", color: "#007ACC" },
        { name: "React", level: "Proficient", category: "tools", icon: "Boxes", color: "#61DAFB" },
      ]
    }
  ],

  experiences: [
    {
      company: "Futurense Technology",
      role: "Business Analyst Intern",
      period: "Jun 26 – Aug 26",
      location: "India / Remote",
      type: "Internship",
      badge: "Featured Internship",
      description: "Collaborated with a cross-functional team to analyze 5+ business datasets, derive key actionable insights, execute feature engineering, and uncover customer behaviour patterns.",
      responsibilities: [
        "Collaborated with a cross-functional team to analyze 5+ business datasets and derive key strategic insights.",
        "Executed data cleaning, feature engineering, and exploratory data analysis (EDA) to enhance model readiness.",
        "Uncovered customer behaviour patterns and operational inefficiencies to guide strategic business actions."
      ],
      achievements: [
        "Enhanced model readiness by implementing automated data cleaning and feature transformation pipelines.",
        "Delivered actionable exploratory analysis uncovering critical customer behavior patterns."
      ],
      techStack: ["Python", "SQL", "Data Cleaning", "Feature Engineering", "EDA", "Business Intelligence", "Power BI"]
    }
  ] as Experience[],

  projects: [
    {
      id: "ai-health-prediction",
      title: "AI Health Prediction System",
      subtitle: "Random Forest, SMOTE, AWS Lambda & GenAI Health Reports",
      category: "GenAI & ML",
      date: "Apr 26",
      tagline: "Engineered a serverless Random Forest health risk prediction engine deployed on AWS Lambda with SHAP explainability and GenAI reports.",
      description: "An intelligent healthcare prediction application that estimates patient health risks in real time. Deployed on AWS Lambda with categorical encoding and SMOTE balancing, paired with a React frontend and Generative AI for personalized medical insights.",
      problem: "Traditional health risk prediction models suffer from severe class imbalance and lack clear explainability for medical practitioners.",
      solution: "Engineered a robust Random Forest pipeline using SMOTE oversampling, deployed the inference model to serverless AWS Lambda, integrated SHAP for local and global feature attribution, and connected Generative AI to generate personalized natural-language health reports.",
      keyFeatures: [
        "Random Forest classification model optimized with SMOTE and categorical feature encoding.",
        "Serverless deployment on AWS Lambda with REST API gateway for real-time predictions.",
        "Interactive React web application for intuitive patient risk scoring.",
        "SHAP (SHapley Additive exPlanations) explainability module for transparent factor attribution.",
        "Generative AI integration to synthesize personalized, actionable health recommendations."
      ],
      metrics: [
        "High Model Sensitivity on Balanced SMOTE Dataset",
        "Sub-100ms Serverless Prediction Latency on AWS Lambda",
        "100% Transparent Feature Attribution via SHAP"
      ],
      technologies: ["Python", "AWS Lambda", "AWS EC2", "Scikit-Learn", "Pandas", "React", "SHAP", "Generative AI", "SMOTE"],
      githubUrl: "https://github.com/harshithasurisetti6-ops/my-portfolio",
      liveDemoUrl: "https://my-portfolio-three-beige-97.vercel.app",
      featured: true,
      accentColor: "#00f0ff",
      badge: "Flagship AI Project"
    },
    {
      id: "zomato-clone-app",
      title: "Zomato Clone Application",
      subtitle: "Desktop Food Delivery App with Python, MySQL & Tkinter",
      category: "Full-Stack Apps",
      date: "Jul 26",
      tagline: "Comprehensive desktop food delivery application with robust MySQL relational database backend and order simulation.",
      description: "A desktop food ordering system built with Python, Tkinter, and MySQL. Implements core restaurant discovery, cart management, secure user authentication with mysql-connector, and verified data integrity across 100+ simulated transactions.",
      problem: "Offline food ordering systems often suffer from database inconsistency and lack streamlined profile management.",
      solution: "Developed a desktop application replicating core food ordering workflows, backed by normalized MySQL schemas, parameterized SQL queries for security, and real-time transaction processing.",
      keyFeatures: [
        "Interactive graphical user interface engineered with Python Tkinter.",
        "Secure backend integration utilizing mysql-connector for authentication and user profiles.",
        "Menu browsing, cart calculation, order placement, and status tracking.",
        "Transaction testing simulation with 100+ concurrent orders validating schema integrity."
      ],
      metrics: [
        "100+ Order Transactions Simulated with 100% Integrity",
        "Zero SQL Injection Vulnerabilities with Parameterized Queries",
        "Sub-second Database Query Response Times"
      ],
      technologies: ["Python", "MySQL", "Tkinter", "mysql-connector", "Relational Database Design"],
      githubUrl: "https://github.com/harshithasurisetti6-ops/my-portfolio",
      featured: true,
      accentColor: "#ec4899",
      badge: "Desktop & DB Engine"
    },
    {
      id: "azure-cloud-infra",
      title: "Azure Cloud Infrastructure Deployment",
      subtitle: "Virtual Machines, Linux, VNet, NSG & Web Server Hosting",
      category: "Cloud & DevOps",
      date: "Jan 26",
      tagline: "Deployed and configured resilient Microsoft Azure cloud infrastructure with Virtual Networks, NSGs, and Linux web servers.",
      description: "End-to-end cloud infrastructure provisioning on Microsoft Azure. Configured Azure Virtual Machines with Linux, established secure Virtual Networks (VNets), strict Network Security Group (NSG) firewall rules, and automated web server deployments via SSH.",
      problem: "Deploying applications without proper network isolation and security group rules exposes servers to unauthorized access and downtime.",
      solution: "Architected a secure Azure cloud environment using custom subnet topology, granular NSG inbound/outbound rules, SSH key authentication, and Nginx/Apache web server configurations on Linux VMs.",
      keyFeatures: [
        "Azure Virtual Machine provisioning and Linux system administration.",
        "Virtual Network (VNet) topology with segmented public and private subnets.",
        "Network Security Group (NSG) firewall policies restricting ports to secure SSH and HTTP/HTTPS.",
        "Automated web server configuration demonstrating cloud-based application hosting."
      ],
      metrics: [
        "99.9% High Availability Cloud Deployment",
        "Hardened Network Security Rules with Zero Unauthorized Port Exposure",
        "Automated SSH Key Authentication Protocol"
      ],
      technologies: ["Microsoft Azure", "Azure Virtual Machines", "Linux", "SSH", "Virtual Networks (VNet)", "Network Security Groups (NSG)"],
      githubUrl: "https://github.com/harshithasurisetti6-ops/my-portfolio",
      featured: true,
      accentColor: "#a855f7",
      badge: "Cloud Infrastructure"
    }
  ] as Project[],

  certificates: [
    {
      id: "oracle-ds",
      title: "Professional Data Science Certification",
      issuer: "Oracle",
      issueDate: "Oct 2025",
      credentialId: "OCI-DS-PRO-2025",
      verifyUrl: "https://catalog-education.oracle.com",
      category: "Data Science & Cloud",
      color: "#F80000",
      skills: ["Machine Learning", "Data Science", "Model Deployment", "Python"]
    },
    {
      id: "hackerrank-sql",
      title: "SQL (Intermediate) Certificate",
      issuer: "HackerRank",
      issueDate: "Sep 2025",
      credentialId: "HR-SQL-INT-2025",
      verifyUrl: "https://www.hackerrank.com/certificates",
      category: "Databases & Querying",
      color: "#00EA64",
      skills: ["Complex Joins", "Subqueries", "Window Functions", "Data Integrity"]
    },
    {
      id: "ms-dp900",
      title: "DP-900: Azure Data Fundamentals",
      issuer: "Microsoft Certified",
      issueDate: "Dec 2025",
      credentialId: "MS-DP900-AZURE",
      verifyUrl: "https://learn.microsoft.com/credentials",
      category: "Cloud Data Architecture",
      color: "#008AD7",
      skills: ["Azure Databricks", "Azure Synapse", "ADF", "Cosmos DB", "Storage"]
    }
  ],

  achievements: [
    {
      id: "hands-on-exp",
      title: "Practical AI & Data Visualization Mastery",
      metric: "Hands",
      suffix: "-On",
      highlight: "Practical Applied Engineering",
      description: "Gained comprehensive hands-on experience with Python, SQL, and data visualization tools through building real-world applications.",
      year: "2025 - 2026",
      iconName: "Award"
    },
    {
      id: "cloud-mlops",
      title: "Serverless ML & Cloud Deployment",
      metric: "100",
      suffix: "%",
      highlight: "AWS Lambda & Azure VNet",
      description: "Successfully deployed scalable machine learning models on AWS Lambda and orchestrated secure virtual networks on Azure.",
      year: "2026",
      iconName: "Trophy"
    },
    {
      id: "simulated-orders",
      title: "100+ Transaction Integrity Validation",
      metric: "100",
      suffix: "+",
      highlight: "System Logic & Security",
      description: "Validated backend logic and workflow efficiency across 100+ concurrent simulated database transactions in Python & MySQL.",
      year: "2026",
      iconName: "Star"
    },
    {
      id: "academic-distinction",
      title: "Secondary & Higher Secondary Distinction",
      metric: "92",
      suffix: "%+",
      highlight: "Board Examinations",
      description: "Secured 90% in Intermediate (MPC) and 92% in Matriculation with distinction across quantitative sciences.",
      year: "2023 - 2025",
      iconName: "GraduationCap"
    }
  ],

  education: [
    {
      institution: "Lovely Professional University",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      period: "Aug 25 – Present",
      score: "CGPA: 5.2",
      location: "Phagwara, Punjab",
      highlights: [
        "Core Coursework: Machine Learning, Database Management Systems, Computer Networks, Operating Systems, Cloud Computing.",
        "Hands-on development of AI health risk models, AWS Lambda integrations, and Azure cloud infrastructure."
      ],
      icon: "GraduationCap"
    },
    {
      institution: "Narayana Jr. College",
      degree: "Intermediate (MPC)",
      period: "Jun 24 – Mar 25",
      score: "Percentage: 90%",
      location: "Vishakapatnam, Andhra Pradesh",
      highlights: [
        "Specialized in Mathematics, Physics, and Chemistry.",
        "Demonstrated strong mathematical foundations and analytical problem-solving skills."
      ],
      icon: "BookOpen"
    },
    {
      institution: "Bondapalli High School",
      degree: "Matriculation (Class X)",
      period: "Jun 22 – Mar 23",
      score: "Percentage: 92%",
      location: "Vizianagaram, Andhra Pradesh",
      highlights: [
        "Graduated with 92% distinction.",
        "Excelled in foundational sciences, mathematics, and computing logic."
      ],
      icon: "Award"
    }
  ]
};

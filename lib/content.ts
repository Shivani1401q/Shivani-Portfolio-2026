import {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  Github,
  GraduationCap,
  LineChart,
  LucideIcon,
  MonitorPlay,
  Rocket,
  Sparkles,
  Terminal,
  Users
} from "lucide-react";

export const profile = {
  name: "Shivani Bidari",
  siteName: "Shivani — Cybersecurity & Data",
  email: "shivanirajbidari@gmail.com",
  location: "India",
  linkedin: "https://www.linkedin.com/in/shivani-bidari",
  github: "https://github.com/your-username",
  resume: "/resume/shivani-resume-placeholder.pdf",
  tagline: ["Learning.", "Building.", "Creating.", "Growing."],
  roles: [
    "Data Analyst",
    "Python Developer",
    "AI Explorer",
    "Problem Solver",
    "Continuous Learner"
  ]
};

export type TimelineItem = {
  title: string;
  period: string;
  icon: LucideIcon;
  detail: string;
  outcome: string;
};

export const timeline: TimelineItem[] = [
  {
    title: "Graduation",
    period: "Foundation",
    icon: GraduationCap,
    detail: "Built the academic foundation for problem solving, communication, and structured thinking.",
    outcome: "Learned to turn unfamiliar topics into step-by-step study plans."
  },
  {
    title: "Learning Python",
    period: "Programming",
    icon: Code2,
    detail: "Practiced syntax, data structures, file handling, automation, and analysis workflows.",
    outcome: "Used Python as the bridge between data, logic, and practical projects."
  },
  {
    title: "Learning SQL",
    period: "Data",
    icon: Database,
    detail: "Studied queries, joins, aggregations, filtering, and database thinking.",
    outcome: "Gained confidence extracting answers from structured data."
  },
  {
    title: "Learning MySQL",
    period: "Databases",
    icon: Database,
    detail: "Explored relational database design, table relationships, and analysis-ready datasets.",
    outcome: "Connected raw data storage with reporting and insight generation."
  },
  {
    title: "Learning Power BI",
    period: "BI",
    icon: BarChart3,
    detail: "Created dashboards with measures, visuals, filters, and business-friendly summaries.",
    outcome: "Learned how presentation changes the usefulness of analysis."
  },
  {
    title: "Customer Churn Analysis Project",
    period: "Project",
    icon: Users,
    detail: "Cleaned customer data, explored churn behavior, and built dashboard-ready insights.",
    outcome: "Translated analysis into retention-focused recommendations."
  },
  {
    title: "Stock Market Prediction Project",
    period: "Machine Learning",
    icon: LineChart,
    detail: "Worked with historical stock data, engineered features, trained models, and reviewed metrics.",
    outcome: "Learned the importance of evaluation and cautious interpretation."
  },
  {
    title: "Learning Machine Learning",
    period: "AI",
    icon: BrainCircuit,
    detail: "Studied supervised learning, model training, feature engineering, and validation.",
    outcome: "Started thinking in experiments rather than only tutorials."
  },
  {
    title: "Exploring Large Language Models",
    period: "LLMs",
    icon: Sparkles,
    detail: "Explored transformers, prompting, embeddings, vector databases, and AI applications.",
    outcome: "Developed a practical map of where AI fits into real workflows."
  },
  {
    title: "Creating NotebookLM Educational Videos",
    period: "Content",
    icon: MonitorPlay,
    detail: "Turned research and notes into educational video concepts using NotebookLM.",
    outcome: "Practiced explaining technical ideas in clear, memorable ways."
  },
  {
    title: "BNP Paribas Hackathon",
    period: "Hackathon",
    icon: Users,
    detail: "Participated in a BNP Paribas hackathon focusing on financial data and analytics.",
    outcome: "Gained hands-on experience collaborating under time pressure and building a prototype solution."
  },
  {
    title: "Preparing for IT & Data Analytics Roles",
    period: "Career",
    icon: Rocket,
    detail: "Practicing interviews, polishing projects, and improving communication around technical work.",
    outcome: "Positioning projects as evidence of thinking, ownership, and growth."
  }
];

export const projects = [
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    summary:
      "A business analytics project that studies why customers leave and turns raw data into retention insights.",
    accent: "aqua",
    tools: ["Python", "MySQL", "Power BI", "Data Cleaning", "Visualization", "Business Insights"],
    problem:
      "A company needs to understand which customer behaviors are linked to churn so teams can improve retention.",
    objective:
      "Clean and analyze customer data, identify churn patterns, and present the findings in a dashboard.",
    workflow: ["Collect data", "Clean records", "Load into MySQL", "Analyze patterns", "Build Power BI dashboard", "Explain actions"],
    challenges: [
      "Handling missing and inconsistent customer records",
      "Choosing metrics that recruiters and business teams can understand",
      "Turning analysis into recommendations instead of only charts"
    ],
    solutions: [
      "Created a repeatable cleaning workflow in Python",
      "Used SQL to segment customers and validate totals",
      "Designed a dashboard around churn drivers and retention opportunities"
    ],
    lessons: [
      "Business context decides which analysis matters",
      "Clean data is more valuable than a complicated chart",
      "Dashboards should lead to decisions"
    ],
    future: ["Add cohort analysis", "Use predictive churn scoring", "Connect a live database"],
    github: "https://github.com/your-username/customer-churn-analysis",
    demo: "",
    screenshots: ["/assets/churn-1.png"]
  },
  {
    slug: "stock-market-prediction",
    title: "Stock Market Prediction",
    summary:
      "A machine learning learning project using historical stock data, features, training, and evaluation.",
    accent: "coral",
    tools: ["Python", "Machine Learning", "Historical Stock Data", "Feature Engineering", "Model Training", "Evaluation Metrics"],
    problem:
      "Market data is noisy, fast moving, and difficult to interpret without a disciplined modeling workflow.",
    objective:
      "Practice the end-to-end ML pipeline and learn how predictions should be evaluated responsibly.",
    workflow: ["Collect historical prices", "Engineer features", "Split data", "Train model", "Evaluate metrics", "Document learning"],
    challenges: [
      "Avoiding overconfidence in prediction results",
      "Understanding how time-based data differs from normal tabular data",
      "Choosing features that are meaningful rather than decorative"
    ],
    solutions: [
      "Separated training and evaluation periods",
      "Focused on learning outcomes and model behavior",
      "Compared metrics before claiming performance"
    ],
    lessons: [
      "ML is an experiment loop",
      "Evaluation is as important as training",
      "Good documentation makes the project recruiter-friendly"
    ],
    future: ["Add backtesting", "Compare algorithms", "Build an interactive Streamlit demo"],
    github: "https://github.com/your-username/stock-market-prediction",
    demo: "",
    screenshots: []
  }
  ,
  {
    slug: "portfolio-site",
    title: "Personal Portfolio Website",
    summary: "A modern portfolio site built with Next.js to showcase projects, blog posts, and a resume.",
    accent: "teal",
    tools: ["Next.js", "React", "Tailwind CSS"],
    problem: "Need a professional web presence to present projects and resume clearly.",
    objective: "Build a fast, accessible, and deployable portfolio site.",
    workflow: ["Design UI", "Create components", "Populate content", "Deploy"],
    challenges: ["Responsive layout", "Content organization"],
    solutions: ["Component-driven UI", "Clear navigation and sections"],
    lessons: ["Small details improve perceived polish"],
    future: ["Add blog and CMS integration"],
    github: "https://github.com/your-username/portfolio-site",
    demo: "",
    screenshots: ["/assets/portfolio-1.png"]
  },
  
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis Pipeline",
    summary: "Processed text data to produce sentiment scores and topic summaries for business insights.",
    accent: "green",
    tools: ["Python", "NLTK", "Pandas", "Visualization"],
    problem: "Understand public sentiment from customer feedback.",
    objective: "Generate signals that inform product decisions.",
    workflow: ["Collect text", "Preprocess", "Model", "Visualize"],
    challenges: ["Noisy text", "Sarcasm detection"],
    solutions: ["Careful preprocessing", "Human review"],
    lessons: ["Labels and evaluation matter for trustable signals"],
    future: ["Fine-tune models for domain-specific language"],
    github: "https://github.com/your-username/sentiment-analysis",
    demo: "",
    screenshots: []
  },
  {
    slug: "security-incident-analysis",
    title: "Security Incident Analysis",
    summary: "Analyzed simulated security incidents to identify root causes and remediation steps.",
    accent: "red",
    tools: ["Python", "Log analysis", "Elastic Stack"],
    problem: "Practice detecting and responding to security incidents.",
    objective: "Create repeatable analysis playbooks and dashboards.",
    workflow: ["Ingest logs", "Detect anomalies", "Triage incidents", "Document"],
    challenges: ["Large noisy logs", "False positives"],
    solutions: ["Improved alert tuning", "Automated enrichments"],
    lessons: ["Context and enrichment reduce triage time"],
    future: ["Add automated containment scripts"],
    github: "https://github.com/your-username/security-incident-analysis",
    demo: "",
    screenshots: []
  }
];

export const skills = [
  { name: "Python", group: "Programming", experience: "Project based", confidence: 82, project: "Customer Churn, Stock Prediction" },
  { name: "SQL", group: "Programming", experience: "Query practice", confidence: 78, project: "Customer Churn" },
  { name: "MySQL", group: "Programming", experience: "Database workflows", confidence: 74, project: "Customer Churn" },
  { name: "HTML", group: "Programming", experience: "Frontend basics", confidence: 80, project: "Portfolio" },
  { name: "CSS", group: "Programming", experience: "Responsive UI", confidence: 76, project: "Portfolio" },
  { name: "JavaScript", group: "Programming", experience: "Interactive UI", confidence: 68, project: "Portfolio" },
  { name: "React", group: "Programming", experience: "Components", confidence: 64, project: "Portfolio" },
  { name: "Next.js", group: "Programming", experience: "Pages and API routes", confidence: 58, project: "Portfolio" },
  { name: "Power BI", group: "Data Analytics", experience: "Dashboards", confidence: 78, project: "Customer Churn" },
  { name: "Excel", group: "Data Analytics", experience: "Analysis basics", confidence: 72, project: "Reports" },
  { name: "Machine Learning", group: "AI", experience: "Learning projects", confidence: 62, project: "Stock Prediction" },
  { name: "Artificial Intelligence", group: "AI", experience: "LLM exploration", confidence: 66, project: "NotebookLM Videos" },
  { name: "Git", group: "Version Control", experience: "Daily workflow", confidence: 70, project: "All projects" },
  { name: "GitHub", group: "Version Control", experience: "Project hosting", confidence: 70, project: "All projects" }
];

// Remove example embedded YouTube videos by default. To add your own videos,
// add objects with `title`, `embed` (iframe URL), `thumbnail`, and `description`.
export const videos: Array<any> = [
  {
    title: "Meet Shivani Bidari",
    date: "2026-07-07",
    thumbnail: "/assets/video-llm.svg",
    embed: "/assets/Meet_Shivani_Bidari.mp4",
    description: "Short self-introduction video.",
    prompting: "Personal introduction video.",
    learning: ""
  }
];

// Certificates: add entries here with `name`, `issuer`, `date`, and optional `link` or `file`.
export const certificates = [
  {
    name: "AWS Certified Developer – Associate (DVA-C02) — IAM",
    issuer: "Amazon Web Services",
    date: "2024",
    link: "https://www.linkedin.com/in/shivani-bidari",
    file: ""
  },
  {
    name: "CRISC 2023 – SIEM & SOAR",
    issuer: "CRISC / Training",
    date: "2023",
    link: "https://www.linkedin.com/in/shivani-bidari",
    file: ""
  },
  {
    name: "AI Skills Passport",
    issuer: "EY & Microsoft",
    date: "2024",
    link: "https://www.linkedin.com/in/shivani-bidari",
    file: ""
  },
  {
    name: "Certified Information Systems Security Professional (CISSP)",
    issuer: "Skillsoft",
    date: "2024",
    link: "https://www.linkedin.com/in/shivani-bidari",
    file: ""
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    date: "2024",
    link: "https://www.linkedin.com/in/shivani-bidari",
    file: ""
  }
];

// Professional experience entries shown on the resume page.
export const experience = [
  {
    company: "Target",
    role: "Cybersecurity Analyst",
    period: "2023 - Present",
    detail: "Worked on threat detection, incident response, and security monitoring for enterprise systems.",
    highlights: [
      "Performed log analysis and triage for security incidents",
      "Built automation scripts to accelerate investigations",
      "Collaborated with cross-functional teams on remediation"
    ]
  }
];

export const articles = [
  "What Customer Churn Taught Me",
  "How I Built My First ML Project",
  "Understanding Large Language Models",
  "Creating Educational Videos Using NotebookLM",
  "My Job Preparation Journey",
  "Lessons From Every Interview"
];

export const achievements = [
  { label: "Projects Completed", value: "5+", icon: BadgeCheck },
  { label: "Videos Created", value: "Add Yours", icon: MonitorPlay },
  { label: "Technologies Learned", value: "14+", icon: Terminal },
  { label: "Hours Invested", value: "300+", icon: FileSpreadsheet },
  { label: "Certificates", value: "3+", icon: GraduationCap }
];

export const techStack = [
  "Python",
  "SQL",
  "MySQL",
  "Power BI",
  "Excel",
  "React",
  "Next.js",
  "Git",
  "GitHub",
  "VS Code",
  "NotebookLM",
  "ChatGPT"
];

export const hireReasons = [
  "Fast Learner",
  "Problem Solver",
  "Strong Analytical Thinking",
  "Continuous Learner",
  "Adaptable",
  "Curious About AI",
  "Team Player",
  "Excellent Communication",
  "Project-Based Learning"
];

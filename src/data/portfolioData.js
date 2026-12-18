import {
  Award,
  BookOpen,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Trophy,
  Wrench,
} from 'lucide-react'

/**
 * Centralized Portfolio Data
 * --------------------------
 * Edit this file to update personal links, project URLs, or add verified achievements.
 * Placeholder values are clearly marked so you can customize them before deployment.
 */
export const profile = {
  name: 'Gokul S',
  brandHandle: 'GOKUL.DEV',
  subtitle: 'Computer Science Engineer | AI & Data Science Student | Developer',
  headline: 'AI & Data Science Student | AI/ML Enthusiast | Python Developer | Exploring Generative AI and RAG.',
  shortTagline:
    'Building intelligent, reliable systems with Python, Machine Learning, Retrieval-Augmented Generation, and modern full-stack engineering.',
  availabilityBadge: 'Open to AI/ML, Data Science & Software Internships',
  location: 'Chennai, Tamil Nadu, India',
  // Replace with your active email before deploying
  email: 'gokuls.aidev@example.com',
  isEmailPlaceholder: true,
  linkedin: 'https://www.linkedin.com/in/gokul-s-2304s/',
  github: 'https://github.com/gokul1210',
  isGithubPlaceholder: false,
  portraitUrl: '/gokul-hero-3d.png',
  resumeUrl: '/resume/Gokul_S_Updated_Resume.pdf',
}

export const careerInterests = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Designing predictive models, anomaly detection pipelines, and practical ML workflows.',
    icon: BrainCircuit,
  },
  {
    title: 'Generative AI & RAG',
    description: 'Exploring grounded LLM architectures, vector retrieval, and domain-specific assistants.',
    icon: Cpu,
  },
  {
    title: 'Data Science & Data Analytics',
    description: 'Transforming structured and unstructured datasets into clear, actionable insights.',
    icon: Database,
  },
  {
    title: 'Python & Software Development',
    description: 'Building clean backend services, APIs, and responsive full-stack web applications.',
    icon: Terminal,
  },
]

export const skillCategories = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    subtitle: 'Core languages & problem solving',
    icon: Code2,
    accent: 'blue',
    items: ['Python', 'Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    subtitle: 'Responsive interfaces & styling',
    icon: Globe,
    accent: 'red',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    subtitle: 'Server architecture & AI workflows',
    icon: Server,
    accent: 'blue',
    items: ['Django', 'Machine Learning', 'Generative AI', 'RAG'],
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    subtitle: 'Querying, ORM & vector retrieval',
    icon: Database,
    accent: 'red',
    items: ['SQL', 'Vector Search', 'Data Analysis'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools',
    subtitle: 'Workflow, versioning & notebooks',
    icon: Wrench,
    accent: 'blue',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
]

export const projects = [
  {
    id: 'trustrag',
    number: '01',
    title: 'TrustRAG',
    subtitle: 'Domain-Specific Chatbot with Retrieval-Augmented Generation',
    category: 'Generative AI / RAG',
    status: 'Ongoing',
    statusLabel: 'Ongoing / Academic Project',
    accent: 'blue',
    icon: ShieldCheck,
    overview:
      'A domain-specific conversational AI assistant built around Retrieval-Augmented Generation (RAG) to ground model responses in verified source documents and minimize hallucinations.',
    highlights: [
      'Ingests domain documents into chunked embeddings for semantic vector retrieval.',
      'Pairs retrieved context passages with prompt guardrails for citation-backed answers.',
      'Designed with modular Python components for experimenting with retrievers and LLMs.',
    ],
    architectureFlow: ['Document Ingestion', 'Vector Embeddings', 'Semantic Retrieval', 'Grounded LLM Response'],
    techStack: ['Python', 'RAG', 'Generative AI', 'LLMs', 'Vector Search'],
    githubUrl: 'https://github.com/gokul1210',
    demoUrl: '',
    isPlaceholderLinks: true,
  },
  {
    id: 'fraud-detection',
    number: '02',
    title: 'AI Healthcare Insurance Fraud Detection',
    subtitle: 'Intelligent Claims Anomaly & Risk Scoring System',
    category: 'Machine Learning / Analytics',
    status: 'Concept',
    statusLabel: 'Concept / System Design',
    accent: 'red',
    icon: BrainCircuit,
    overview:
      'An AI-powered healthcare claims monitoring concept designed to identify suspicious billing patterns, duplicate claims, and statistical anomalies while providing interpretable risk signals for reviewers.',
    highlights: [
      'Structured feature engineering pipeline for claim amounts, provider frequency, and procedure codes.',
      'Combines supervised classification and unsupervised anomaly detection concepts.',
      'Envisions an analyst-friendly review dashboard explaining why a claim was flagged.',
    ],
    architectureFlow: ['Claims Data Intake', 'Feature Engineering', 'Anomaly & ML Scoring', 'Explainable Risk Alert'],
    techStack: ['Python', 'Machine Learning', 'Data Analysis', 'SQL', 'React'],
    githubUrl: 'https://github.com/gokul1210',
    demoUrl: '',
    isPlaceholderLinks: true,
  },
  {
    id: 'sports-website',
    number: '03',
    title: 'Online Sports Website using Django',
    subtitle: 'Full-Stack Web Platform Built During Industry Internship',
    category: 'Web Development / Django',
    status: 'Completed',
    statusLabel: 'Completed (Internship)',
    accent: 'blue',
    icon: Layers,
    overview:
      'A full-stack sports web application developed during my internship at Retech Solutions Pvt. Ltd., implementing structured server-side views, dynamic templates, and database-backed content.',
    highlights: [
      'Built using Django MVT architecture with clean routing, templates, and relational models.',
      'Implemented responsive page layouts and structured navigation for sports content and updates.',
      'Gained hands-on exposure to industry development workflows, debugging, and project delivery.',
    ],
    architectureFlow: ['Client Request', 'Django URL Router', 'Views & ORM Models', 'Rendered Templates'],
    techStack: ['Python', 'Django', 'HTML', 'CSS', 'SQL'],
    githubUrl: 'https://github.com/gokul1210',
    demoUrl: '',
    isPlaceholderLinks: true,
  },
]

export const experienceItems = [
  {
    id: 'retech',
    type: 'Internship',
    role: 'Web Development Intern (Django)',
    organization: 'Retech Solutions Pvt. Ltd.',
    period: 'Industry Internship',
    project: 'Online Sports Website using Django',
    summary:
      'Completed an industry internship focused on building an Online Sports Website using the Django framework. Worked across backend views, templates, and structured web application workflows.',
    tags: ['Python', 'Django', 'Web Application Development', 'Team Workflow'],
  },
]

export const leadershipItems = [
  {
    id: 'idea-lab',
    type: 'Leadership & Campus Activities',
    role: 'SEC IDEA Lab Ambassador',
    organization: 'Saveetha Engineering College — IDEA Lab',
    period: 'Active Campus Role',
    summary:
      'Representing the SEC IDEA Lab by supporting technical event management, cross-team event coordination, and active student engagement in innovation and hands-on learning initiatives.',
    responsibilities: [
      'Event Management & Logistics',
      'Inter-departmental Event Coordination',
      'Student Engagement & Innovation Outreach',
    ],
  },
]

export const education = {
  institution: 'Saveetha Engineering College',
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  currentYear: 'III Year Undergraduate',
  expectedGraduation: '2028',
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Data Structures, Algorithms & Databases',
    'Data Science & Statistical Analytics',
    'Generative AI & Software Engineering',
  ],
}

/**
 * Achievements & Certifications (Editable Placeholders)
 * ------------------------------------------------------
 * No fabricated awards or certificates are included.
 * Replace each placeholder with your verified certificate, hackathon, or technical event details.
 */
export const achievementPlaceholders = [
  {
    id: 'hackathon-slot',
    category: 'Hackathons',
    icon: Trophy,
    status: 'Editable Placeholder',
    credentialId: 'HCK-SLOT-01',
    title: '[Add Hackathon Participation / Achievement]',
    issuer: '[Event / Organizer Name — Year]',
    description:
      'Placeholder ready for hackathon projects, problem statements tackled, or team recognition (e.g., Smart India Hackathon / college ideathons).',
  },
  {
    id: 'certification-slot',
    category: 'Certifications',
    icon: Award,
    status: 'Editable Placeholder',
    credentialId: 'CRT-SLOT-02',
    title: '[Add AI / ML / Python Certification]',
    issuer: '[Platform or Institution — Year]',
    description:
      'Placeholder ready for verified course credentials in Machine Learning, Generative AI, Python, or Data Analytics along with credential links.',
  },
  {
    id: 'technical-event-slot',
    category: 'Technical Activities',
    icon: BookOpen,
    status: 'Editable Placeholder',
    credentialId: 'EVT-SLOT-03',
    title: '[Add Workshop / Technical Event / Paper]',
    issuer: '[Department / Community — Year]',
    description:
      'Placeholder ready for technical workshops attended or coordinated, coding contests, or symposium presentations.',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Timeline', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

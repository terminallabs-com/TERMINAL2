export const siteConfig = {
  name: "TERMINAL LABS",
  tagline: "Building intelligent digital solutions that help businesses grow, innovate and lead in the digital era.",
  description:
    "We build intelligent digital solutions that help businesses grow, innovate and lead in the digital era. From AI agents and web development to marketing, video, and DevOps.",
  email: "helloterminallabs@gmail.com",
  location: "Chandigarh, India",
  workingHours: "24/7 (Always Available)",
  social: {
    linkedin: "#",
    twitter: "#",
    github: "#",
    dribbble: "#",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio", hasDropdown: true },
  { label: "About", href: "/about" },
  { label: "Join Us", href: "/join-us" },
  { label: "Contact", href: "/contact" },
];

export const trustedCompanies = [
  { name: "slack", color: "text-slate-800" },
  { name: "Notion", color: "text-slate-800" },
  { name: "asana", color: "text-slate-800" },
  { name: "zapier", color: "text-slate-800" },
  { name: "webflow", color: "text-slate-800" },
];

export const heroPills = [
  "Web Development",
  "Mobile Apps",
  "AI Agents",
  "WhatsApp Automation",
  "Social Media",
  "Video Production",
  "Data Analytics",
  "Digital Ads",
  "SEO Optimization",
  "DevOps & Cloud",
];

// All 15 Services extracted from PDFs in assets/services-content/
export const services = [
  {
    id: "web-development",
    icon: "Code",
    title: "Web Design & Development",
    tagline: "Build a Website That Works as Hard as You Do",
    description: "Your website is often the first impression customers have of your business. We create modern, responsive, and high-performing websites that combine beautiful design with seamless functionality.",
    features: ["Business Websites", "Landing Pages", "E-Commerce Stores", "Custom Web Applications", "CMS Development", "SEO Friendly Development"],
    category: "Development",
  },
  {
    id: "mobile-app-development",
    icon: "Smartphone",
    title: "Mobile App Development",
    tagline: "Powerful Mobile Experiences Built for Modern Businesses",
    description: "Whether you're launching a startup or expanding an existing business, we develop mobile applications that are intuitive, secure, and built for long-term growth across Android and iOS.",
    features: ["Android Development", "iOS Development", "Cross Platform Apps", "Backend Integration", "Payment Gateway", "App Store Deployment"],
    category: "Development",
  },
  {
    id: "ai-agents",
    icon: "Brain",
    title: "AI Agents",
    tagline: "Intelligent AI Solutions That Save Time and Improve Productivity",
    description: "Empower your business with AI agents that automate conversations, simplify operations, and assist your team around the clock with faster, smarter customer experiences.",
    features: ["AI Chatbots", "AI Assistants", "Custom Knowledge Bases", "Customer Support", "Lead Qualification", "Process Automation"],
    category: "Artificial Intelligence",
  },
  {
    id: "whatsapp-automation",
    icon: "MessageSquare",
    title: "WhatsApp Business Automation",
    tagline: "Transform Customer Conversations Into Business Opportunities",
    description: "Reach your customers on the platform they use every day. Our WhatsApp automation solutions help you respond instantly, automate support, nurture leads, and simplify communication.",
    features: ["WhatsApp Business API", "AI Chatbots", "Automated Replies", "Broadcast Campaigns", "Lead Capture", "Customer Notifications"],
    category: "Automation",
  },
  {
    id: "social-media-management",
    icon: "Share2",
    title: "Social Media Management",
    tagline: "Build a Brand People Recognize and Trust",
    description: "A strong social media presence helps your business stay connected with customers and reach new audiences. We create engaging content and manage your online communities.",
    features: ["Content Planning", "Creative Design", "Copywriting", "Scheduling", "Community Management", "Performance Reporting"],
    category: "Marketing",
  },
  {
    id: "video-editing-production",
    icon: "Video",
    title: "Video Editing & Production",
    tagline: "Create Content That Captures Attention and Inspires Action",
    description: "Video has become one of the most effective ways to connect with your audience. We produce high-quality videos that tell your story, promote your brand, and increase engagement.",
    features: ["Promotional Videos", "Reels & Shorts", "Motion Graphics", "Sound Design", "Color Correction", "YouTube Video Editing"],
    category: "Creative Content",
  },
  {
    id: "data-analytics-visualization",
    icon: "BarChart3",
    title: "Data Analytics & Visualization",
    tagline: "Turn Raw Data Into Valuable Business Insights",
    description: "We organize, analyze, and visualize information through interactive dashboards and reports that help you understand performance, identify trends, and uncover opportunities for growth.",
    features: ["Interactive Dashboards", "Business Intelligence", "Data Visualization", "KPI Reporting", "Performance Tracking", "Executive Reports"],
    category: "Data & Insights",
  },
  {
    id: "ads-content-creation",
    icon: "Target",
    title: "Ads & Content Creation",
    tagline: "Reach the Right Audience With Content That Converts",
    description: "Successful marketing starts with compelling content and strategic advertising. We create persuasive campaigns designed to attract qualified leads and generate measurable business results.",
    features: ["Google Ads", "Meta Ads", "Content Creation", "Creative Design", "Campaign Optimization", "Performance Tracking"],
    category: "Marketing",
  },
  {
    id: "automation-workflows",
    icon: "Zap",
    title: "Automation Workflows",
    tagline: "Streamline Your Operations With Smart Automation",
    description: "Reduce manual work and improve efficiency by connecting your business tools through intelligent automation. We design workflows that eliminate repetitive tasks.",
    features: ["Workflow Automation", "API Integration", "Zapier Automation", "Make Automation", "CRM Automation", "Custom Business Workflows"],
    category: "Automation",
  },
  {
    id: "seo-search-engine-optimization",
    icon: "Search",
    title: "Search Engine Optimization (SEO)",
    tagline: "Increase Your Visibility and Attract More Organic Traffic",
    description: "A well-optimized website helps customers find your business before they find your competitors. Our SEO strategies improve search rankings and increase organic traffic.",
    features: ["Technical SEO", "On Page SEO", "Keyword Research", "Content Optimization", "Local SEO", "SEO Audits"],
    category: "Marketing",
  },
  {
    id: "copywriting-ghostwriting",
    icon: "FileText",
    title: "Copywriting & Ghostwriting",
    tagline: "Words That Build Trust and Drive Action",
    description: "Great writing communicates, persuades, and inspires. We create compelling content that reflects your brand voice while helping you connect with your audience and achieve goals.",
    features: ["Website Copy", "Blogs & Articles", "Sales Pages", "Email Campaigns", "LinkedIn Ghostwriting", "Brand Messaging"],
    category: "Creative Content",
  },
  {
    id: "discord-server-management",
    icon: "Users",
    title: "Discord Server Management",
    tagline: "Build an Active and Well Managed Community",
    description: "A thriving online community strengthens customer relationships. We help businesses create, organize, and manage professional Discord communities that remain active and secure.",
    features: ["Server Setup", "Channel Organization", "Role Management", "Community Moderation", "Bot Configuration", "Member Engagement"],
    category: "Community",
  },
  {
    id: "data-cleaning",
    icon: "Database",
    title: "Data Cleaning",
    tagline: "Improve Accuracy With Clean and Reliable Data",
    description: "Quality decisions begin with quality data. We clean, organize, and standardize your datasets by removing duplicates, correcting inconsistencies, and preparing your information.",
    features: ["Data Cleaning", "Duplicate Removal", "Data Validation", "Spreadsheet Optimization", "Data Formatting", "Database Preparation"],
    category: "Data & Insights",
  },
  {
    id: "devops-cloud-solutions",
    icon: "Cloud",
    title: "DevOps & Cloud Solutions",
    tagline: "Build Reliable Infrastructure That Scales With Your Business",
    description: "Modern businesses require secure, scalable, and efficient infrastructure. We help you deploy, automate, and manage cloud environments that improve application performance.",
    features: ["Cloud Deployment", "CI/CD Pipelines", "Docker & Kubernetes", "Server Management", "Infrastructure Automation", "Cloud Security"],
    category: "Infrastructure",
  },
  {
    id: "ui-ux-brand-identity-design",
    icon: "Palette",
    title: "UI/UX & Brand Identity Design",
    tagline: "Create Memorable Experiences That Strengthen Your Brand",
    description: "Exceptional design is about more than aesthetics. We craft intuitive user experiences and distinctive brand identities that build credibility and improve usability.",
    features: ["UI Design", "UX Research", "Wireframing", "Prototyping", "Brand Logo Design", "Brand Style Guidelines"],
    category: "Design",
  },
];

export const solutions = [
  {
    title: "AI-Powered Platforms",
    description: "Intelligent platforms that learn, adapt and provide real-time insights for your enterprise.",
    icon: "Cpu",
  },
  {
    title: "Digital Transformation",
    description: "We help businesses modernize their processes, legacy code, and underlying technology.",
    icon: "RefreshCw",
  },
  {
    title: "Cloud Enablement",
    description: "Migrate, optimize and scale with secure cloud solutions engineered for zero downtime.",
    icon: "Cloud",
  },
  {
    title: "Business Automation",
    description: "Automate complex multi-step workflows and boost productivity with smart autonomous systems.",
    icon: "Workflow",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery & Analysis",
    description: "We dive deep into your business goals, target audience, and system requirements to map out the ideal technical strategy."
  },
  {
    number: "02",
    title: "Architecture & Design",
    description: "Our team designs pixel-perfect UI/UX interfaces and plans scalable cloud & database architecture before writing code."
  },
  {
    number: "03",
    title: "Agile Development",
    description: "We build in sprint cycles with continuous integration, automated testing, and transparent weekly progress demos."
  },
  {
    number: "04",
    title: "Deployment & Scaling",
    description: "Smooth deployment to cloud infrastructure with automated monitoring, security audits, and load testing."
  }
];

export const techStack = {
  frontend: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "TS" },
    { name: "Tailwind CSS", icon: "🎨" },
  ],
  backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "Python", icon: "🐍" },
    { name: "Go", icon: "🔷" },
    { name: "PostgreSQL", icon: "🐘" },
  ],
  aiMl: [
    { name: "TensorFlow", icon: "🧠" },
    { name: "PyTorch", icon: "🔬" },
    { name: "OpenAI", icon: "🤖" },
    { name: "LangChain", icon: "🔗" },
  ],
  cloud: [
    { name: "AWS", icon: "☁️" },
    { name: "Google Cloud", icon: "🌐" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
  ],
};

export const faqItems = [
  {
    question: "What services does Terminal Labs provide?",
    answer: "We specialize in 15 core digital services including Web Development, Mobile Apps, AI Agents, WhatsApp Automation, Social Media Management, Video Production, SEO, Data Analytics, DevOps, and Brand Design."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope. Focused MVPs or automation workflows launch in 2-4 weeks, while full enterprise web/mobile platforms take 6-12 weeks."
  },
  {
    question: "Who owns the code and intellectual property?",
    answer: "You retain 100% ownership of all source code, design assets, and IP upon project completion."
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Yes, we provide continuous monitoring, regular updates, SLA guarantees, and dedicated retainer teams for all 15 service offerings."
  }
];

export const portfolioCategories = [
  "All Projects",
  "AI Platforms",
  "SaaS Products",
  "Web Platforms",
  "Mobile Apps",
];

export const portfolioItems = [
  {
    title: "AI Analytics Platform",
    category: "AI Platforms",
    description: "Enterprise-grade AI solution for real-time data analysis and intelligent insights.",
    tags: ["AI/Machine Learning", "Python", "React"],
    image: "/projects/ai-analytics.png",
    icon: "Brain",
  },
  {
    title: "WhatsApp CRM Engine",
    category: "SaaS Products",
    description: "Automated customer broadcast and instant lead capture integration.",
    tags: ["WhatsApp API", "Automation", "Node.js"],
    image: "/projects/whatsapp-crm.jpg",
    icon: "MessageSquare",
  },
  {
    title: "SaaS Management System",
    category: "SaaS Products",
    description: "Scalable SaaS platform for businesses to manage operations efficiently.",
    tags: ["SaaS Platform", "Next.js", "TypeScript"],
    image: "/projects/saas-platform.jpg",
    icon: "Layers",
  },
  {
    title: "Corporate Website",
    category: "Web Platforms",
    description: "High-converting corporate website built for a global consulting firm.",
    tags: ["Web Platform", "React", "Tailwind"],
    image: "/projects/corporate-website.jpg",
    icon: "Globe",
  },
  {
    title: "Brand Identity & Design System",
    category: "Web Platforms",
    description: "Complete UI/UX design system and brand style guide for a global agency.",
    tags: ["UI/UX", "Brand Design", "Figma"],
    image: "/projects/brand-identity.jpg",
    icon: "Palette",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Apps",
    description: "Next-gen mobile banking app with biometric authentication.",
    tags: ["Mobile Development", "React Native", "iOS"],
    image: "/projects/mobile-banking.jpg",
    icon: "Smartphone",
  },
  {
    title: "Automated Video Production Hub",
    category: "Web Platforms",
    description: "AI-driven video synthesis and automated motion graphic production engine.",
    tags: ["Video AI", "Automation", "Node.js"],
    image: "/projects/video-hub.png",
    icon: "Video",
  },
  {
    title: "Cloud DevOps Infrastructure",
    category: "SaaS Products",
    description: "Continuous integration and automated multi-cloud deployment pipeline.",
    tags: ["DevOps", "Cloud", "Kubernetes"],
    image: "/projects/cloud-devops.png",
    icon: "Cloud",
  },
];

export const whyChooseUsFeatures = [
  {
    title: "Expert Team",
    description: "Skilled professionals with deep technical expertise across all 15 digital disciplines.",
    icon: "Users",
  },
  {
    title: "Client-Centric Approach",
    description: "We work closely with you to understand your exact business goals and target audience.",
    icon: "UserCheck",
  },
  {
    title: "Agile & Transparent",
    description: "We follow agile methodologies and keep you in the loop every sprint with real-time updates.",
    icon: "RefreshCw",
  },
  {
    title: "Quality & Reliability",
    description: "We deliver secure, scalable, and high-quality software and creative assets built to last.",
    icon: "ShieldCheck",
  },
];

export const whyChooseUsStats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Expert Engineers" },
  { value: 5, suffix: "+", label: "Years of Excellence" },
];

export const caseStudy = {
  badge: "CASE STUDY",
  title: "AI-Powered Analytics Platform",
  description:
    "We built a powerful analytics platform for a leading enterprise to help them turn data into actionable insights and drive growth.",
  results: [
    { metric: "40%", label: "Increase in Efficiency" },
    { metric: "60%", label: "Reduction in Manual Work" },
    { metric: "3x", label: "Faster Decision Making" },
  ],
  image: "/real-ai-analytics.jpg",
};

export const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for startups and small projects.",
    monthlyPrice: 199,
    yearlyPrice: 159,
    features: [
      "Up to 2 Services",
      "Basic Support",
      "Standard Features",
      "Email Support",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses.",
    monthlyPrice: 499,
    yearlyPrice: 399,
    features: [
      "Up to 5 Services",
      "Priority Support",
      "Advanced Automation & AI",
      "API Integrations",
      "Dedicated Account Manager",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    description: "For large organizations and complex needs.",
    monthlyPrice: 1999,
    yearlyPrice: 1599,
    features: [
      "All 15 Services Included",
      "24/7 Priority Support",
      "Custom Solutions & DevOps",
      "Dedicated Engineering Team",
      "SLA Guarantees",
    ],
    popular: false,
    cta: "Get Started",
  },
];

export const testimonials = [
  {
    quote:
      "Terminal Labs transformed our idea into a powerful product. Their team delivered incredible web development and AI agents on time!",
    name: "Sarah Johnson",
    role: "CEO",
    company: "NovaSphere",
    rating: 5,
  },
  {
    quote:
      "Professional, reliable and highly skilled. They handled our DevOps, cloud solutions, and WhatsApp automation flawlessly.",
    name: "David Smith",
    role: "CTO",
    company: "Vertex Cloud",
    rating: 5,
  },
  {
    quote:
      "Their SEO, video production, and social media team helped us increase organic reach and leads by over 40%. Highly recommended!",
    name: "Emily Davis",
    role: "Product Head",
    company: "HealthPlus",
    rating: 5,
  },
];

export const openPositions = [
  {
    id: "ai-engineer",
    title: "Senior AI / ML Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Chandigarh, India / Remote",
    experience: "3+ Years",
    description: "Lead the design and development of autonomous AI agents, RAG systems, and LLM integrations.",
  },
  {
    id: "fullstack-developer",
    title: "Full-Stack Web Engineer (Next.js)",
    department: "Development",
    type: "Full-time",
    location: "Chandigarh, India / Remote",
    experience: "2+ Years",
    description: "Build ultra-fast Next.js, React, and Node.js web platforms for market-leading enterprise clients.",
  },
  {
    id: "uiux-designer",
    title: "UI/UX & Product Designer",
    department: "Design",
    type: "Full-time",
    location: "Chandigarh, India / Hybrid",
    experience: "2+ Years",
    description: "Craft modern glassmorphic SaaS design systems, user journeys, and high-conversion web interfaces.",
  },
  {
    id: "devops-engineer",
    title: "DevOps & Cloud Architect",
    department: "Infrastructure",
    type: "Full-time",
    location: "Chandigarh, India / Remote",
    experience: "3+ Years",
    description: "Architect automated CI/CD pipelines, Docker/Kubernetes clusters, and multi-cloud server security.",
  },
  {
    id: "growth-marketing-lead",
    title: "Growth Marketing Specialist",
    department: "Marketing",
    type: "Full-time",
    location: "Chandigarh, India",
    experience: "2+ Years",
    description: "Drive digital ad campaigns, performance marketing, and conversion optimization for global clients.",
  },
];

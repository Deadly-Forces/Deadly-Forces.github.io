export interface Project {
  id: string;
  name: string;
  oneLiner: string;
  stack: string[];
  status: "Shipped" | "In progress" | "Research" | "[TODO]";
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  notes?: string; // Optional field for claims/metrics, kept empty by default
}

export interface ProfileData {
  name: string;
  title: string;
  education: {
    degree: string;
    institution: string;
    campus: string;
    startYear: number;
    graduationYear: number;
  };
  languages: string[];
  credentials: { subject: string; issuer: string; date: string }[];
  focus: string;
  objective: string;
  snapshot: {
    whatIAm: string;
    capabilities: string[];
    gapCovered: string;
  };
  projects: Project[];
  availability: {
    timezone: string;
    days: string;
    hours: string;
    notes: string;
    responseTime: string;
  };
  bookingUrl: string;
  contact: {
    email: string;
    resumeUrl: string;
    github: string;
    linkedin: string;
  };
}

export const profile: ProfileData = {
  name: "Nikunj Kaslikar",
  title: "Full-stack developer & AI/ML engineer",
  education: {
    degree: "B.Tech in Computer Science and Engineering (AI/ML)",
    institution: "SRM Institute of Science and Technology",
    campus: "Vadapalani Campus, Chennai",
    startYear: 2023,
    graduationYear: 2027,
  },
  languages: ["English", "Hindi", "Marathi"],
  credentials: [
    { subject: "Deep learning with Python", issuer: "Udemy", date: "Jul 2026" },
    { subject: "Docker and Kubernetes", issuer: "Udemy", date: "Jan 2026" },
    { subject: "Getting started with GitHub", issuer: "Microsoft", date: "Dec 2024" },
  ],
  focus:
    "I build web apps with AI search, stream live data to dashboards and test how fast models run on everyday laptops.",
  objective:
    "I’m looking for internships in full-stack development, backend engineering and applied AI. I’m also open to research collaborations.",
  snapshot: {
    whatIAm:
      "CSE (AI/ML) student at SRM IST Chennai, graduating 2027. Building robust full-stack applications with integrated, production-ready AI workflows.",
    capabilities: [
      "Architect scalable full-stack products from database schemas (PostgreSQL/Supabase) and backend APIs (Node.js/WebSockets) to responsive Next.js web applications.",
      "Build custom AI tools, automated code reviewers, and intelligent developer workflows that accelerate productivity.",
      "Design real-time computer vision pipelines for live video analysis, optical flow tracking, and perceptual classification.",
      "Engineer deep learning benchmarking suites profiling hardware inference latency distributions and compute throughput.",
      "Implement systems automation utilities, real-time telemetry streaming platforms, and network vulnerability discovery scanners.",
    ],
    gapCovered:
      "AI features usually stall between the model, the backend and the UI. I cover all three.",
  },
  projects: [
    {
      id: "adaptive-control-hri-paper",
      name: "Adaptive Control Strategies for Human-Robot Interaction in Industrial Setting",
      oneLiner:
        "Peer-reviewed research paper published in IJIREEICE detailing an Adaptive Control Strategy (ACS) integrating reinforcement learning, fuzzy logic, and model predictive control (MPC) with multimodal sensory fusion achieving >96% interaction accuracy.",
      stack: [
        "Robotics",
        "Adaptive Control",
        "Reinforcement Learning",
        "Fuzzy Logic",
        "MPC",
        "IJIREEICE",
      ],
      status: "Research",
      featured: true,
      paperUrl:
        "https://ijireeice.com/wp-content/uploads/2025/11/IJIREEICE.2025.131045-adaptive.pdf",
      liveUrl:
        "https://ijireeice.com/papers/adaptive-control-strategies-for-human-robot-interaction-in-industrial-setting/",
      notes: "IJIREEICE Vol. 13, Issue 10 • DOI: 10.17148/IJIREEICE.2025.131045",
    },
    {
      id: "ai-code-reviewer",
      name: "AI Code Reviewer",
      oneLiner:
        "I built a Next.js app that reviews pasted code or uploaded files in 20+ languages. It uses OpenRouter to explain issues, suggest improvements and return a revised version you can copy.",
      stack: ["Next.js", "TypeScript", "OpenRouter", "Tailwind CSS"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Ai-Code-Reviewer",
      liveUrl: "https://ai-code-reviewer-seven-rho.vercel.app/",
    },
    {
      id: "ai-benchmarking",
      name: "AI Workload Benchmarking Framework",
      oneLiner:
        "I built a dashboard to compare AI models on laptop CPUs and integrated GPUs. It tracks latency over long runs and measures how quickly TinyLlama produces its first token.",
      stack: ["Python", "OpenVINO", "Streamlit", "TinyLlama"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/ai-workload-benchmarking-framework",
      liveUrl: undefined,
    },
    {
      id: "freshmart",
      name: "FreshMart",
      oneLiner:
        "I built a grocery storefront where shoppers can search by description or photo. Supabase handles accounts and orders, with separate views for customers, admins and delivery staff.",
      stack: ["Next.js", "TypeScript", "Supabase", "OpenRouter"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/fresh-mart",
      liveUrl: undefined,
    },
    {
      id: "micro-expression",
      name: "Micro-Expression Detection System",
      oneLiner:
        "I built a CPU-based video pipeline that tracks 478 facial landmarks. Optical flow locates brief changes between frames before an SVM classifies the movement.",
      stack: ["Python", "MediaPipe", "OpenCV", "scikit-learn"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Micro-Expression-Detection-System",
      liveUrl: undefined,
    },
    {
      id: "ship-tracker",
      name: "Ship-Tracker (Maritime Telemetry)",
      oneLiner:
        "I combined multiple vessel feeds into one live map. A FastAPI backend streams positions and alerts to React over WebSockets, with PostGIS handling geographic queries.",
      stack: ["FastAPI", "React", "PostGIS", "Redis", "WebSockets"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Ship-Tracker",
      liveUrl: undefined,
    },
    {
      id: "careershield",
      name: "CareerShield",
      oneLiner:
        "Intelligent career protection platform designed to identify fraudulent job postings, verify credentials, and protect applicant data.",
      stack: ["Full-Stack", "AI Security", "Web Platform", "Verification"],
      status: "In progress",
      featured: true,

      liveUrl: undefined,
    },
    {
      id: "diskcleaner",
      name: "DiskCleaner",
      oneLiner:
        "Linux system cache cleaner and disk optimization utility written in Bash for automated junk clearing and storage reclamation.",
      stack: ["Bash", "Linux", "Shell Scripting", "System Administration"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/DiskCleaner",
      liveUrl: undefined,
    },
    {
      id: "trakerzz",
      name: "Trakerzz",
      oneLiner:
        "Lightweight network reconnaissance utility tracking IP routing, geographical coordinates, and network endpoint details.",
      stack: ["Python", "Networking", "APIs", "Geolocation"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Trakerzz",
      liveUrl: undefined,
    },
    {
      id: "upgrading-linux",
      name: "Upgrading-Linux",
      oneLiner:
        "Interactive automation tool for identifying broken Linux packages, repairing file dependencies, and upgrading system software.",
      stack: ["Shell", "Linux", "Package Management", "Automation"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Upgrading-Linux",
      liveUrl: undefined,
    },
    {
      id: "vulnerability-scanner",
      name: "Vulnerability Scanner",
      oneLiner:
        "Automated network and web security scanner testing open ports, identifying network misconfigurations, and detecting vulnerabilities.",
      stack: ["Python", "Cybersecurity", "Network Recon", "Port Scanning"],
      status: "Shipped",
      featured: true,
      repoUrl: "https://github.com/Deadly-Forces/Vulnerability-Scanner",
      liveUrl: undefined,
    },
    {
      id: "zenith-os-assistant",
      name: "Zenith OS Assistant",
      oneLiner:
        "An SVCE Hackathon project for organizing files and automating browser tasks. The link opens my fork of the project.",
      stack: ["Python", "Automation", "OS Management", "File System"],
      status: "Shipped",
      featured: true,
      repoUrl:
        "https://github.com/Deadly-Forces/Zenith-OS-Assistant-Smart-File-and-Browser-Manager",
      liveUrl: undefined,
    },
  ],
  availability: {
    timezone: "Asia/Kolkata (IST, UTC+5:30)",
    days: "Monday - Friday",
    hours: "10:00 AM - 6:00 PM IST",
    notes: "Open for Software Engineering and AI/ML internships & technical collaborations",
    responseTime: "Within 24 hours",
  },
  bookingUrl: "https://cal.com/nikunj-kaslikar-9kbylp",
  contact: {
    email: "nikunjravikaslikar@gmail.com",
    resumeUrl:
      "https://drive.google.com/file/d/12XDUR9mDtAHh9X9t6OjbQOqNmwA5tKdM/view?usp=drive_link",
    github: "https://github.com/Deadly-Forces",
    linkedin: "https://www.linkedin.com/in/nikunj-kaslikar",
  },
};

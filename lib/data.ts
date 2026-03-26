export const personal = {
  name: "Selvaguru Sethuraman",
  title: "Cybersecurity & AI Researcher",
  tagline: "Building secure systems at the intersection of AI and cybersecurity.",
  email: "selvaguru2017@gmail.com",
  phone: "+91 9600703266",
  linkedin: "linkedin.com/in/selvaguru-sethuraman",
  linkedinUrl: "https://linkedin.com/in/selvaguru-sethuraman",
  location: "Chennai, India",
};

export const education = [
  {
    degree: "Master's degree, Computer Forensics and Cybersecurity",
    institution: "University of Greenwich",
    location: "London, UK",
    period: "2022 – 2023",
  },
  {
    degree: "Bachelor of Engineering, Computer Science and Engineering",
    institution: "K. Ramakrishnan College of Engineering",
    location: "Trichy, India",
    period: "2017 – 2021",
  },
];

export const skills = [
  {
    category: "Pentesting Tools",
    tags: ["Nmap", "Burp Suite", "OWASP ZAP", "Postman", "SQLMap", "Manual Testing"],
  },
  {
    category: "SIEM & Monitoring",
    tags: ["Splunk", "Custom AI Log Monitor"],
  },
  {
    category: "Languages & Scripts",
    tags: ["Python", "Linux Bash", "C"],
  },
  {
    category: "Frameworks",
    tags: ["Flask", "FastAPI", "Langchain", "Langgraph"],
  },
  {
    category: "AI Tools",
    tags: ["Claude Code", "Codex", "Gemini CLI", "Ollama"],
  },
  {
    category: "Standards",
    tags: ["OWASP Top 10", "ISO/IEC 27001", "PCI"],
  },
];

export const experience = [
  {
    role: "Cybersecurity and AI Researcher",
    company: "QantusLab",
    location: "Chennai, India",
    period: "August 2025 – Present",
    bullets: [
      "Built RAG-based security intelligence systems that retrieve threat intel (MITRE ATT&CK data, logs) and generate real-time insights for analysts, improving detection quality and reducing investigation time.",
      "Automated SOC workflows using AI + RAG, enabling enriched alert summaries, correlation of threats across logs, and AI-assisted incident response while maintaining strict cybersecurity best practices.",
      "Developed secure data ingestion & retrieval pipelines with access control, encryption, and metadata filtering to ensure compliance and prevent leakage of sensitive security logs or incident data.",
    ],
  },
  {
    role: "Product Security Intern",
    company: "NM Software Solutions",
    location: "Newcastle, UK",
    period: "June 2023 – June 2025",
    bullets: [
      "Conducted black-box and white-box pentests on web apps/APIs, uncovering high-risk vulnerabilities (OWASP) and delivering actionable fixes using tools like Burp Suite, ZAP, SQLMap, and Postman.",
      "Exploit Validation & API Security: Developed and executed proof-of-concept exploits to validate vulnerabilities in APIs and backend services; verified fixes and regression-tested endpoints post-remediation.",
      "Detection & Incident Triage: Correlated SIEM (Splunk) logs with test activity to detect real-world exploitation paths, performed root-cause analysis, and supported rapid incident response.",
    ],
  },
];

export const projects = [
  {
    title: "AI Linux Agent",
    description:
      "A distributed system enabling remote Linux command execution through natural language prompts via an AI-powered web interface. Uses Google Gemini + LangChain for command decomposition, real-time WebSocket communication, and Firebase authentication. Supports multi-machine monitoring and complex operations like installation, file management, and service control.",
    stack: ["FastAPI", "LangChain", "Google Gemini", "Vue.js 3", "WebSockets", "MongoDB", "Firebase", "Docker"],
    github: "https://github.com/selvaguru-s/lang_AI_Agent",
  },
  {
    title: "RAG as a Service (QantusLab)",
    description:
      "A multi-tenant RAG platform enabling users to build personalized knowledge bases from documents and web content, accessible via REST API and MCP (Model Context Protocol). Features a unified 768D embedding system, Qdrant vector database with tenant isolation, and supports PDF, DOCX, web scraping, and semantic search.",
    stack: ["FastAPI", "LangChain", "Ollama llama 3.1", "Qdrant", "PostgreSQL", "Celery", "Redis", "React 19", "Docker"],
    github: "https://github.com/selvaguru-s/Qantuslab_whole",
  },
];

export const certifications = [
  { name: "CompTIA PenTest+", issuer: "CompTIA" },
  { name: "Ethical Hacking Essential", issuer: "EC-Council" },
  { name: "Certified Network Security Specialist", issuer: "ICSI" },
];

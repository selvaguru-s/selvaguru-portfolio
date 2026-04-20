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
    role: "Freelance AI Solutions Engineer",
    company: "Qantuslab",
    location: "Remote",
    period: "July 2025 – Present",
    bullets: [
      "Founded and operate Qantuslab, a personal freelance platform for delivering AI automation, custom AI development, and intelligent business solutions to clients in India and the UK.",
      "Built a custom RAG system and AI automation workflows for Pacific Creation (pacificcreation.in), streamlining their business operations and content management.",
      "Developed AI-powered automation solutions for Uzavan, enabling efficient scaling of business processes through intelligent agent systems.",
      "Designed and deployed a custom AI sales agent for a UK-based client that automates lead qualification, meeting scheduling, and follow-ups, significantly reducing manual workload.",
      "Implemented end-to-end AI pipelines using LangChain, FastAPI, vector databases, and LLM integrations tailored to each client's specific requirements.",
    ],
  },
  {
    role: "Product Security Intern (Unpaid)",
    company: "NM Software Solutions",
    location: "London, UK",
    period: "January 2025 – June 2025",
    bullets: [
      "Conducted black-box and white-box penetration tests on web applications and APIs, identifying high-risk vulnerabilities aligned with the OWASP Top 10 and delivering actionable remediation guidance using Burp Suite, ZAP, SQLMap, and Postman.",
      "Developed and executed proof-of-concept exploits to validate vulnerabilities in APIs and backend services; verified fixes and regression-tested endpoints post-remediation.",
      "Correlated SIEM (Splunk) logs with test activity to detect real-world exploitation paths, performed root-cause analysis, and supported rapid incident response workflows.",
    ],
  },
  {
    role: "Trading Assistant (IT Support)",
    company: "Sainsbury's",
    location: "London, UK",
    period: "October 2022 – June 2025",
    bullets: [
      "Provided first-line technical support for POS and self-checkout systems, resolving hardware and software issues in real time to minimise downtime.",
      "Troubleshot payment failures, system errors, and connectivity issues across a high-volume retail environment.",
      "Managed inventory data using handheld devices and internal systems; performed system-based stock audits and ensured data accuracy across pricing and product information systems.",
      "Escalated complex technical issues to relevant support teams, ensuring timely resolution and system continuity.",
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

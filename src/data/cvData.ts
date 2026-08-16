import { CVData } from "../types/cv";

export const cvData: CVData = {
  profile: {
    name: "System Engineer",
    title: "Software & Systems Engineer",
    summary:
      "Computer scientist specializing in low-level Linux systems programming, Rust/Tauri desktop application architecture, and full-stack backend development.",
    contact: {
      email: "engineer@domain.com",
      phone: "+92 300 0000000",
      location: "Pakistan",
      github: "github.com/engineer",
      linkedin: "linkedin.com/in/engineer",
    },
    languages: ["English (Professional)", "Urdu (Native)"],
    interests: [
      "Low-Level Kernel Dev",
      "Calisthenics & Bodyweight Progressions",
      "System Customization & Desktop Environments",
    ],
  },
  education: [
    {
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "International Islamic University Islamabad (IIUI)",
      location: "Islamabad, Pakistan",
      period: "Graduated",
      details:
        "Focus on Operating Systems, Computer Architecture, and Systems Programming.",
    },
  ],
  certificates: [
    {
      title: "Security Operations & Infrastructure",
      issuer: "Cyber Security Academy",
      date: "2024",
    },
    {
      title: "Full-Stack Web Engineering",
      issuer: "Dev Institute",
      date: "2023",
    },
  ],
  experiences: [
    {
      role: "Security Operations Center (SOC) Infrastructure Lead",
      company: "Startup Venture",
      location: "Pakistan",
      period: "1 Year",
      achievements: [
        "Architected and deployed complete SOC infrastructure framework from ground up.",
        "Engineered real-time telemetry processing pipelines and event monitors.",
      ],
      techStack: ["Linux", "Security Tools", "Bash", "Networking"],
    },
    {
      role: "Full-Stack Systems & Web Engineer",
      company: "Independent Projects & Contracts",
      location: "Remote",
      period: "2023 - Present",
      achievements: [
        "Built custom backend media engines and database integrations using Laravel and PHP.",
        "Developed custom UI modules and client-facing desktop interfaces using React and Tauri.",
      ],
      techStack: ["PHP", "Laravel", "React", "TypeScript", "MySQL"],
    },
  ],
  skills: [
    {
      category: "Systems & Desktop",
      skills: [
        { name: "Rust", details: "Tauri v2, Systems Tooling" },
        { name: "C & Linux", details: "Low-level Kernel & Cache Research" },
        { name: "Tauri / Electron", details: "Native Desktop Wrappers" },
      ],
    },
    {
      category: "Full-Stack & Backend",
      skills: [
        { name: "PHP / Laravel", details: "REST APIs, Custom Engines" },
        { name: "React / TypeScript", details: "Modern UI Component Design" },
        { name: "PostgreSQL / MySQL", details: "Schema Design & Optimization" },
      ],
    },
  ],
  projects: [
    {
      id: "cache-research",
      title: "Cache Coherency & False Sharing Benchmark",
      category: "Systems Research",
      description:
        "Low-level C/Linux benchmark suite examining false sharing latency and CPU cache line invalidation across multi-threaded workloads.",
      techStack: ["C", "Linux", "pthreads", "GDB"],
      highlights: [
        "Measured core-to-core cache line bouncing metrics under heavy synchronization.",
        "Optimized thread memory alignment to eliminate cache thrashing.",
      ],
    },
    {
      id: "context-resume",
      title: "Context Resume Engine",
      category: "Desktop Application",
      description:
        "Local-first Tauri v2 + React application for contextual CV search, interactive filtering, and dynamic PDF exportation.",
      techStack: ["Tauri v2", "Rust", "React", "TypeScript"],
      highlights: [
        "Configured native WebKitGTK rendering pipeline with DRI3 Linux fallbacks.",
        "Built instant multi-tag filter matrix and responsive layout views.",
      ],
    },
    {
      id: "electron-wa-desktop",
      title: "Custom Linux Desktop Wrapper",
      category: "Desktop Application",
      description:
        "Custom Linux desktop launcher environment tailored for system notification daemons.",
      techStack: ["Rust", "Tauri", "Linux", "Bash"],
      highlights: [
        "Integrated custom window management rules and launcher tray controls.",
      ],
    },
  ],
};

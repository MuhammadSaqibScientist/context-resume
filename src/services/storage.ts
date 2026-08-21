// src/services/storage.ts
import { MasterResumeData } from "../types/resume";

const STORAGE_KEY = "context_resume_master_v1";

export const initialResumeData: MasterResumeData = {
  profile: {
    images: [],
    name: "System Engineer",
    title: "Software & Systems Engineer",
    summary:
      "Computer scientist specializing in low-level Linux systems programming and full-stack development.",
    email: "engineer@domain.com",
    phone: "+92 300 0000000",
    location: "Pakistan",
    github: "https://github.com/engineer",
    linkedin: "https://linkedin.com/in/engineer",
  },
  availableTags: [
    "php",
    "laravel",
    "react",
    "typescript",
    "linux",
    "c",
    "systems",
    "security",
    "wordpress",
  ],
  experiences: [
    {
      id: "exp-1",
      role: "SOC Infrastructure Lead",
      company: "Startup Venture",
      location: "Pakistan",
      period: "1 Year",
      achievements: [
        "Architected and deployed complete Security Operations Center infrastructure framework.",
        "Engineered real-time telemetry processing pipelines and event monitors.",
      ],
      tags: ["linux", "security", "systems"],
    },
    {
      id: "exp-2",
      role: "Full-Stack Software Developer",
      company: "Tech Solutions",
      location: "Pakistan",
      period: "6 Months",
      achievements: [
        "Engineered custom PHP/Laravel media engine and REST API pipelines.",
        "Built responsive web components in React and TypeScript.",
      ],
      tags: ["php", "laravel", "react", "typescript"],
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "Cache Coherency & False Sharing Benchmark",
      category: "Systems Research",
      description:
        "Low-level C/Linux benchmark suite examining false sharing latency and CPU cache line invalidation across multi-threaded workloads.",
      techStack: ["C", "Linux", "pthreads", "GDB"],
      highlights: [
        "Measured core-to-core cache line bouncing metrics under heavy synchronization.",
        "Optimized thread memory alignment to eliminate cache thrashing.",
      ],
      tags: ["c", "linux", "systems"],
    },
    {
      id: "proj-2",
      title: "Context Resume Engine",
      category: "Web Application",
      description:
        "Local-first React application for contextual CV search, interactive filtering, and dynamic database querying.",
      techStack: ["React", "TypeScript", "IndexedDB"],
      highlights: [
        "Built instant multi-tag filter matrix and responsive web views.",
        "Implemented client-side PDF compilation with zero server dependency.",
      ],
      tags: ["react", "typescript"],
    },
  ],
  skills: [
    {
      id: "sk-1",
      category: "Systems Programming",
      name: "C / Linux Kernel",
      details: "Memory alignment, cache profiling",
      tags: ["c", "linux", "systems"],
    },
    {
      id: "sk-2",
      category: "Backend Engineering",
      name: "PHP / Laravel",
      details: "REST APIs, Custom engines, Eloquent",
      tags: ["php", "laravel"],
    },
    {
      id: "sk-3",
      category: "Frontend Engineering",
      name: "React / TypeScript",
      details: "State management, Component Architecture",
      tags: ["react", "typescript"],
    },
  ],
  certificates: [
    {
      id: "cert-1",
      title: "Security Operations & Infrastructure",
      issuer: "Cyber Security Academy",
      date: "2024",
      tags: ["security", "linux"],
    },
    {
      id: "cert-2",
      title: "Full-Stack Web Engineering",
      issuer: "Dev Institute",
      date: "2023",
      tags: ["php", "laravel", "react"],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "International Islamic University Islamabad (IIUI)",
      location: "Islamabad, Pakistan",
      period: "Graduated",
      details:
        "Focus on Operating Systems, Computer Architecture, and Systems Programming.",
      tags: ["systems", "c", "linux"],
    },
  ],
  languages: [
    { id: "lang-1", name: "English", details: "Professional / Fluent" },
    { id: "lang-2", name: "Urdu", details: "Native" },
  ],
  interests: [
    { id: "int-1", name: "Systems Security & eBPF" },
    { id: "int-2", name: "Calisthenics" },
  ],
};

export function loadMasterData(): MasterResumeData {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    saveMasterData(initialResumeData);
    return initialResumeData;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse storage, resetting to default", e);
    return initialResumeData;
  }
}

export function saveMasterData(data: MasterResumeData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function exportDataAsJSON(data: MasterResumeData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `context_resume_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

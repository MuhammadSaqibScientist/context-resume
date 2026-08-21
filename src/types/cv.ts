export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github?: string;
  linkedin?: string;
  website?: string;
}

export interface Profile {
  name: string;
  title: string;
  summary: string;
  contact: ContactInfo;
  languages: string[];
  interests: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
  grade?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  techStack?: string[];
}

export interface Skill {
  name: string;
  details?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  highlights: string[];
  repoUrl?: string;
}

export interface CVData {
  profile: Profile;
  education: Education[];
  certificates: Certificate[];
  experiences: Experience[];
  skills: SkillCategory[];
  projects: Project[];
}

// src/types/resume.ts

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
  grade?: string;
  tags: string[];
}

export type TemplateId = "modern" | "executive" | "tech";

export interface ProfileImage {
  id: string;
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  title: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  github?: string;
  linkedin?: string;
  images: ProfileImage[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  highlights?: string[];
  tags: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  tags: string[];
}

export interface SkillItem {
  id: string;
  category: string;
  name: string;
  details?: string;
  tags: string[];
}

export interface SimpleItem {
  id: string;
  name: string;
  details?: string;
  tags?: string[];
}

export interface MasterResumeData {
  profile: Profile;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  skills: SkillItem[];
  education: EducationItem[];
  availableTags: string[];
  languages?: SimpleItem[];
  interests?: SimpleItem[];
}

export interface BuildConfiguration {
  selectedTemplate: TemplateId;
  selectedImageId?: string;
  activeTags: string[];
  manualIncludedIds: string[];
  excludedIds: string[];
}

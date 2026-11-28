export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'web' | 'saas' | 'android' | 'ai' | 'client' | 'mockup';
  status: 'Released' | 'Live' | 'Client Project' | 'Mock-up' | 'In Development';
  featured?: boolean;
  year?: string;
  link?: string;
  repoLink?: string;
  image: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  contributions: string[];
  platforms: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string; iconName?: string }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  tag: string;
  responsibilities: string[];
  projectLink?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

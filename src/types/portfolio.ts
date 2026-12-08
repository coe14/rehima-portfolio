export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  category: 'Full-Stack MERN' | 'Frontend & Dashboard' | 'System Architecture';
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}
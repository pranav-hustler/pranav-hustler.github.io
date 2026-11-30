export type ThemeMode = 'sky' | 'dark';
export type ActivePortal = null | 'work' | 'projects';

export interface Milestone {
  year: string;
  title: string;
  subtitle: string;
  details: string[];
  metrics?: { label: string; value: string }[];
}

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  dateBadge: string;
  summary: string;
  bullets: string[];
  metrics: { label: string; value: string; context: string }[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  benchmarkUrl?: string;
  benchmarkLabel?: string;
  benchmarkNote?: string;
}

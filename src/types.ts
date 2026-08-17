export interface Project {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  description: string;
  tags: string[];
  deliverables: string[];
  role: string;
  accentColor: string;
  liveUrl?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  phase: string;
  duration: string;
  description: string;
  bullets: string[];
}

export interface Experiment {
  id: string;
  title: string;
  category: string;
  interactiveType: 'gravity' | 'matrix' | 'particles' | 'audio' | 'glitch';
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

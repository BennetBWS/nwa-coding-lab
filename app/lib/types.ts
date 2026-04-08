export type CategoryId = "food" | "corporate" | "ec" | "media" | "service" | "portfolio";
export type LevelId = "intro" | "beginner" | "intermediate" | "advanced";

export interface Category {
  id: CategoryId;
  name: string;
  nameEn: string;
  icon: string;
  color: string;
  description: string;
  demand: number;
}

export interface Level {
  id: LevelId;
  name: string;
  order: number;
  color: string;
}

export interface Client {
  companyName: string;
  industry: string;
  contactPerson: string;
  contactRole: string;
  projectType: string;
  budget: number;
  deadline: string;
  background: string;
  requirements: string[];
  personality: string;
  mustAvoid: string[];
  successMetric: string;
  directionNotes: string;
}

export interface DirectionStep {
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface Direction {
  steps: DirectionStep[];
  checklist: string[];
  submission: {
    method: string;
    format: string[];
  };
}

export interface Challenge {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: CategoryId;
  level: LevelId;
  estimatedHours: number;
  description: string;
  learningPoints: string[];
  techStack: string[];
  freelanceValue: string;
  demoUrl: string;
  thumbnail: string;
  client?: Client;
  direction?: Direction;
}

export interface ChallengesData {
  version: string;
  lastUpdated: string;
  categories: Category[];
  levels: Level[];
  challenges: Challenge[];
}

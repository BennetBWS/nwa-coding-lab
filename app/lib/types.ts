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
}

export interface ChallengesData {
  version: string;
  lastUpdated: string;
  categories: Category[];
  levels: Level[];
  challenges: Challenge[];
}

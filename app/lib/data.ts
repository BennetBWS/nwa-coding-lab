import data from "@/../metadata/challenges.json";
import type { ChallengesData, Challenge, Category, Level, CategoryId, LevelId } from "./types";

const challengesData = data as ChallengesData;

export function getAllChallenges(): Challenge[] {
  return challengesData.challenges;
}

export function getAllCategories(): Category[] {
  return challengesData.categories;
}

export function getAllLevels(): Level[] {
  return challengesData.levels;
}

export function getCategory(id: CategoryId): Category | undefined {
  return challengesData.categories.find((c) => c.id === id);
}

export function getLevel(id: LevelId): Level | undefined {
  return challengesData.levels.find((l) => l.id === id);
}

export function getChallengeBySlug(slug: string): Challenge | undefined {
  return challengesData.challenges.find((c) => c.slug === slug);
}

export function getChallengesByCategory(categoryId: CategoryId): Challenge[] {
  return challengesData.challenges.filter((c) => c.category === categoryId);
}

export function getChallengesGroupedByCategory(): Record<CategoryId, Challenge[]> {
  const grouped: Partial<Record<CategoryId, Challenge[]>> = {};
  for (const ch of challengesData.challenges) {
    if (!grouped[ch.category]) grouped[ch.category] = [];
    grouped[ch.category]!.push(ch);
  }
  // sort by level within each category
  const levelOrder: Record<LevelId, number> = {
    intro: 1, beginner: 2, intermediate: 3, advanced: 4,
  };
  for (const k in grouped) {
    grouped[k as CategoryId]!.sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);
  }
  return grouped as Record<CategoryId, Challenge[]>;
}

export function getStats() {
  return {
    totalChallenges: challengesData.challenges.length,
    totalCategories: challengesData.categories.length,
    totalHours: challengesData.challenges.reduce((sum, c) => sum + c.estimatedHours, 0),
  };
}

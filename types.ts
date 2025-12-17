export enum Difficulty {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
  EXPERT = 'Expert',
}

export enum Category {
  DAILY_LIFE = 'Daily Life',
  BUSINESS = 'Business',
  ACADEMIC = 'Academic',
  TRAVEL = 'Travel',
  GRAMMAR = 'Grammar',
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string; // HTML or Markdown content
  difficulty: Difficulty;
  category: Category;
  estimatedMinutes: number;
  points: number;
}

export interface UserProgress {
  completedLessonIds: string[];
  favoriteLessonIds: string[];
  totalPoints: number;
  streakDays: number;
  lastLoginDate: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
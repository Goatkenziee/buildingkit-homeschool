export type Subject = "math" | "reading" | "science" | "history" | "writing" | "art" | "music";

export interface SubjectInfo {
  id: Subject;
  label: string;
  icon: string;
  color: string;
  description: string;
  gradeRange: string;
}

export interface Worksheet {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  pageCount: number;
  topics: string[];
}

export interface Game {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  description: string;
  type: "quiz" | "flashcard" | "puzzle" | "interactive";
  duration: string;
  skills: string[];
}

export interface LessonPlan {
  id: string;
  title: string;
  subject: Subject;
  grade: string;
  duration: string;
  description: string;
  objectives: string[];
  materials: string[];
  steps: LessonStep[];
  assessment: string;
}

export interface LessonStep {
  order: number;
  title: string;
  description: string;
  duration: string;
}

export interface Milestone {
  id: string;
  subject: Subject;
  title: string;
  completed: boolean;
  grade: string;
}

export interface WeeklyPlan {
  weekOf: string;
  days: DayPlan[];
}

export interface DayPlan {
  day: string;
  date: string;
  subjects: DaySubject[];
}

export interface DaySubject {
  subject: Subject;
  activity: string;
  duration: string;
}

import type { ReactNode } from "react";

export type LessonLevel = "Pemula" | "Menengah" | "Lanjut";
export type LessonStage = 1 | 2 | 3 | 4;

export interface LessonContent {
  title: string;
  description: string;
  seoTitle?: string;
  level?: LessonLevel;
  stage?: LessonStage;
  objectives: string[];
  explanation: ReactNode;
  diagram?: {
    caption: string;
    content: ReactNode;
  };
  codeExample: {
    label?: string;
    code: string;
  };
  output?: {
    label?: string;
    code: string;
  };
  tips?: ReactNode;
  commonMistakes?: ReactNode;
  summary: ReactNode;
  exercise: ReactNode;
}

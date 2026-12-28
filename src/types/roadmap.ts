import type { LessonLevel, LessonStage } from "./lesson";

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  href: string;
  stage: LessonStage;
  stageLabel: string;
  level: LessonLevel;
}

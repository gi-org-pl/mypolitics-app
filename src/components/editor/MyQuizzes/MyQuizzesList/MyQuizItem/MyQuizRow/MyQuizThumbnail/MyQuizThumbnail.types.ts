import type { MyQuizPreview } from "@/types/my-quizzes";

export interface MyQuizThumbnailProps {
  quizId: string; // seeds the picture
  title?: string; // its first letter stands in for a missing orientation
  preview?: MyQuizPreview;
}

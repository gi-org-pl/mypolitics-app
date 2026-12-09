import type { MessageDescriptor } from "@lingui/core";

// One step of a lesson: its name and what happens in it.
export interface EduLessonStepItem {
  id: string;
  title: MessageDescriptor;
  text: MessageDescriptor;
}

export interface EduLessonStepProps {
  step: EduLessonStepItem;
  number: number; // its place in the lesson, from 1
}

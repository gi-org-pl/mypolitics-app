import type { OwnResult } from "@/types/comparison";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

// Results handed in from a browser, of two quizzes.
export const OWN_RESULTS: OwnResult[] = [
  { surveyId: "survey-a", resultId: "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35" },
  { surveyId: "survey-b", resultId: "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f" },
  { surveyId: "survey-a", resultId: "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a" },
];

// An empty storage of the kind the app keeps its values in.
export const createOwnStorage = () =>
  toJsonStorage<unknown>(createMemoryStorage());

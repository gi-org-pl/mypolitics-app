import type { EduDownload, EduScenario } from "@/types/edu";

export interface EduGuideTeaserProps {
  scenarios: EduScenario[]; // the scenarios the card lists
  guidePath: string; // the guide's page
  guideFile?: EduDownload; // the guide's file; absent until it is uploaded, and then there is no download
}

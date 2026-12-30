import type { EduScenario } from "@/types/edu";

export interface EduGuideTeaserProps {
  scenarios: EduScenario[]; // the scenarios the card lists
  guidePath?: string; // the guide's page; absent while it is hidden, and then there is no link
  guideUrl?: string; // the guide's file; absent until it is uploaded, and then there is no download
}

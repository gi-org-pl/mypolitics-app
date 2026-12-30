import type { ReactNode } from "react";

import type { AdminQuizPart } from "@/types/admin-quiz-view";

export interface AdminQuizPartsProps {
  part: AdminQuizPart;
  onChange: (part: AdminQuizPart) => void;
  children: ReactNode; // the open part
}

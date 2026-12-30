import type { MouseEvent } from "react";

import type { useQuizBuild } from "../utils/useQuizBuild";

export interface BuildStageProps {
  slug: string;
  build: ReturnType<typeof useQuizBuild>;
  onStart: (event: MouseEvent<HTMLAnchorElement>) => void;
}

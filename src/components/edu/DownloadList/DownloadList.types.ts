import type { ReactNode } from "react";

import type { EduDownload } from "@/types/edu";

export interface DownloadListProps {
  heading: ReactNode;
  files: EduDownload[]; // the uploaded files, in their order
}

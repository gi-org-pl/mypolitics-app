import type { ReactNode } from "react";

export interface EduScenariosFileLinkProps {
  fileId: string; // the file, by its identifier in EDU_DOWNLOADS
  url: string; // the file's address
  label: ReactNode; // what the file is
}

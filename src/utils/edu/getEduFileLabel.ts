import type { EduDownload } from "@/types/edu";
import { formatFileSize } from "@/utils/number/formatFileSize";

// The format of a file and, when it is known, its size: "PDF, 21,4 MB".
export const getEduFileLabel = (file: EduDownload, locale: string) =>
  file.sizeBytes === undefined
    ? file.format
    : `${file.format}, ${formatFileSize(file.sizeBytes, locale)}`;

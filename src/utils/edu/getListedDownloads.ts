import type { EduDownload } from "@/types/edu";

// The files that can be downloaded: those with an address. A file that is
// not uploaded yet is not listed, and nothing links to it.
export const getListedDownloads = (
  downloads: readonly EduDownload[],
): EduDownload[] => downloads.filter((file) => file.url !== undefined);

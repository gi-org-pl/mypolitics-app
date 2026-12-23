import { downloadBlob } from "./downloadBlob";

// Hands the browser a text as a file to save, under the given name.
export const downloadTextFile = (
  fileName: string,
  content: string,
  type = "application/json",
): void => downloadBlob(fileName, new Blob([content], { type }));

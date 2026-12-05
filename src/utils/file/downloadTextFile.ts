// Hands the browser a text as a file to save, under the given name: a link
// to the text is pressed and the address is let go right after.
export const downloadTextFile = (
  fileName: string,
  content: string,
  type = "application/json",
): void => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

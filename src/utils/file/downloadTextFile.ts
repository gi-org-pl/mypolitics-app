// Hands the browser a text as a file to save, under the given name: a link
// to the text is put in the page, pressed and taken out again, and the
// address is let go only after the browser has started the download - some
// browsers read it after the press returns.
export const downloadTextFile = (
  fileName: string,
  content: string,
  type = "application/json",
): void => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
};

// No browser says when it has read the file, so this is a guess on the safe
// side, the same as in FileSaver.js. Until then the file only takes up memory.
const URL_LIFETIME_MS = 40_000;

// Hands the browser a file to save, under the given name: a link to it is put
// in the page, pressed and taken out again, and the address is let go only
// after the browser has started the download - some browsers read it after
// the press returns, and Safari on iOS has failed when it was gone by then
// (WebKit bug 211234).
export const downloadBlob = (fileName: string, blob: Blob): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), URL_LIFETIME_MS);
};

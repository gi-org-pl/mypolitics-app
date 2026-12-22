import { readUrlAsDataUri } from "../readUrlAsDataUri";

// Gives the copy of an image the file the page shows, as a data URI. An image
// that cannot be read is taken out of sight and keeps its place, so what lies
// under it shows - the disc of an avatar.
export const inlineImage = async (
  source: HTMLImageElement,
  copy: HTMLImageElement,
): Promise<void> => {
  const url = source.currentSrc || source.src;
  const dataUri = url ? await readUrlAsDataUri(url) : undefined;

  copy.removeAttribute("srcset");
  copy.removeAttribute("loading");
  copy.removeAttribute("decoding");

  if (dataUri) {
    copy.src = dataUri;
  } else {
    copy.removeAttribute("src");
    copy.style.visibility = "hidden";
  }
};

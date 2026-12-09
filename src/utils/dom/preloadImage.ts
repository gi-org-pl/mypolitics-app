// Starts fetching the image at `url` ahead of the moment it is shown, so it
// is in the browser's cache by then. Nothing happens without a URL or where
// there are no images (the prerender).
export const preloadImage = (url?: string) => {
  if (!url || typeof Image === "undefined") return;

  const image = new Image();

  image.src = url;
};

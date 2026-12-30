// Whether an address is a file that can be a quiz's logo: an SVG, which scales
// to any size and can be drawn in white on the dark band of a page. The
// address says it - the path ends in `.svg`, whatever the query - so a page
// that shows the quiz never has to load the file to know.
export const isQuizLogoAddress = (address: string): boolean => {
  try {
    return new URL(address.trim()).pathname.toLowerCase().endsWith(".svg");
  } catch {
    return false;
  }
};

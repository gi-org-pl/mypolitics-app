import poppinsBold from "@fontsource/poppins/files/poppins-latin-700-normal.woff2?url";
import robotoRegular from "@fontsource/roboto/files/roboto-latin-400-normal.woff2?url";

// The font files the first screen of every page needs - Roboto regular for
// the text, Poppins bold for the headings, both in their Latin subset - which
// the root asks the browser to fetch at once, before the stylesheet names
// them. The same files as `src/index.css` imports, so they are fetched once.
export const FONT_PRELOAD_LINKS = [robotoRegular, poppinsBold].map((href) => ({
  rel: "preload",
  as: "font",
  type: "font/woff2",
  href,
  crossOrigin: "anonymous",
}));

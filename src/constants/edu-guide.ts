import { PATHS } from "./paths";

// Whether the guide page is public. While the guide and its files are not
// uploaded, it is hidden: no link leads to it, its address leads to the
// section's landing, and the sitemap and the prerender leave it out. This file
// has no alias imports because the config of React Router reads it through
// `seo.ts`.
export const EDU_GUIDE_PUBLISHED = false;

// Where the links to the guide lead; none while it is hidden.
export const EDU_GUIDE_LINK_PATH: string | undefined = EDU_GUIDE_PUBLISHED
  ? PATHS.eduGuide
  : undefined;

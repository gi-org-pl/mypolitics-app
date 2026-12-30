import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

import { isQuizLogoAddress } from "./isQuizLogoAddress";

// The logo a quiz's own data names, as the app draws it: from the app's own
// image host, and only when the file is one a logo can be (an SVG). Any other
// file the quiz names - a promotional picture, a small PNG - is no logo: the
// quiz is then shown by its name.
export const readQuizLogoUrl = (address?: string): string | undefined =>
  address !== undefined && isQuizLogoAddress(address)
    ? toOwnImageUrl(address)
    : undefined;

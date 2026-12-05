import { SITE_NOINDEX } from "@/constants/document";
import {
  INDEX_ROBOTS,
  NOINDEX_ROBOTS,
  PAGE_NOINDEX_ROBOTS,
} from "@/constants/seo";

// The robots tag of a page: whether it may be indexed. In a build kept out of
// search engines (the dev site) no page may, and links are not followed
// either.
export const toRobots = (noIndex: boolean): string => {
  if (SITE_NOINDEX) return NOINDEX_ROBOTS;

  return noIndex ? PAGE_NOINDEX_ROBOTS : INDEX_ROBOTS;
};

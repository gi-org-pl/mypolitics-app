import type { SocialPlatform } from "@/types/social";

// The profiles of myPolitics, in the order the footer lists them. The footer
// links them, and the structured data of the site names them as the same
// organisation (`sameAs`).
export const SOCIAL_PROFILE_URLS: Record<SocialPlatform, string> = {
  facebook: "https://facebook.com/myPoliticsTest",
  x: "https://x.com/myPolitics__",
  instagram: "https://www.instagram.com/mypolitics_/",
  linkedin: "https://www.linkedin.com/company/mypolitics",
  telegram: "https://t.me/mypoliticsofficial",
  github: "https://github.com/mypolitics",
  youtube: "https://www.youtube.com/myPolitics",
};

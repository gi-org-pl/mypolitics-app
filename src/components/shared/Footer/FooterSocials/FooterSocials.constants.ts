import { msg } from "@lingui/core/macro";
import facebookLogo from "@/assets/icons/facebooklogo.svg";
import githubLogo from "@/assets/icons/githublogo.svg";
import instagramLogo from "@/assets/icons/instagramlogo.svg";
import linkedinLogo from "@/assets/icons/linkedinlogo.svg";
import telegramLogo from "@/assets/icons/telegramlogo.svg";
import xLogo from "@/assets/icons/xlogo.svg";
import youtubeLogo from "@/assets/icons/youtubelogo.svg";
import { SOCIAL_PROFILE_URLS } from "@/constants/social";
import type { SocialLink } from "./FooterSocials.types";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "facebook",
    href: SOCIAL_PROFILE_URLS.facebook,
    icon: facebookLogo,
    ariaLabel: msg`Odwiedź nasz profil na Facebooku`,
  },
  {
    platform: "x",
    href: SOCIAL_PROFILE_URLS.x,
    icon: xLogo,
    ariaLabel: msg`Odwiedź nasz profil na X`,
  },
  {
    platform: "instagram",
    href: SOCIAL_PROFILE_URLS.instagram,
    icon: instagramLogo,
    ariaLabel: msg`Odwiedź nasz profil na Instagramie`,
  },
  {
    platform: "linkedin",
    href: SOCIAL_PROFILE_URLS.linkedin,
    icon: linkedinLogo,
    ariaLabel: msg`Odwiedź nasz profil na LinkedIn`,
  },
  {
    platform: "telegram",
    href: SOCIAL_PROFILE_URLS.telegram,
    icon: telegramLogo,
    ariaLabel: msg`Odwiedź nasz profil na Telegramie`,
  },
  {
    platform: "github",
    href: SOCIAL_PROFILE_URLS.github,
    icon: githubLogo,
    ariaLabel: msg`Odwiedź nasz profil na GitHubie`,
  },
  {
    platform: "youtube",
    href: SOCIAL_PROFILE_URLS.youtube,
    icon: youtubeLogo,
    ariaLabel: msg`Odwiedź nasz kanał na YouTube`,
  },
];

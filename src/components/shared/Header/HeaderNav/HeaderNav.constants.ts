import { msg } from "@lingui/core/macro";
import pollsIcon from "@/assets/vectors/polls-icon.svg";
import { PATHS } from "@/constants/paths";
import type {
  HeaderNavEntry,
  HeaderNavLook,
  HeaderNavVariant,
} from "./HeaderNav.types";

// Only sections that exist: the debates and the list of quizzes return here
// (with `debates-icon.svg` and `quizzes-icon.svg`) in the change that gives
// them a page, so that no page of the site links to a missing one.
export const HEADER_NAV_ENTRIES: HeaderNavEntry[] = [
  {
    key: "polls",
    label: msg`Sondaże`,
    path: PATHS.polls,
    icon: pollsIcon,
    iconClassName: "h-3 w-4",
    external: true,
  },
];

export const HEADER_NAV_LOOKS: Record<HeaderNavVariant, HeaderNavLook> = {
  bar: {
    className: "hidden gap-3 md:flex",
    entries: HEADER_NAV_ENTRIES,
  },
  menu: {
    className:
      "absolute top-full left-0 z-50 mt-px flex w-full flex-col gap-3 border-b border-[#d4e1e4] bg-white px-3.75 py-6 md:hidden",
    entries: [...HEADER_NAV_ENTRIES].reverse(),
  },
};

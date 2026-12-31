import { t } from "@lingui/core/macro";
import giLogo from "@/assets/icons/gi-short-on-light.svg";
import myPoliticsLogo from "@/assets/icons/mypolitics-primary-colour-on-light.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

// The footer is a secondary row, so the logos are smaller than in the header.
// Both stand at 20 px: the GI short logo is at the minimum its brand book
// allows on screen (below that the logomark is used instead), and the
// myPolitics logo is matched to it. Their width and height in the markup are
// that size, in the proportion of each file, so the footer keeps their place
// before they arrive. The row does not shrink: beside the social profiles on
// a tablet the logos would give up their width. The link of the GI logo
// reaches 12 px past it on every side, so that a finger hits it.
export const FooterLeft = () => {
  const isHydrated = useIsHydrated();
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex shrink-0 items-center gap-2 lg:h-8">
      {/* Prerendered pages carry the year of the build; the browser may be
          in a later one, which is not a hydration error. Hydration leaves
          the text of the page as it is, so the key puts a new element, with
          the year of the browser, in its place right after. */}
      <span
        key={isHydrated ? "browser" : "page"}
        suppressHydrationWarning
        className="text-sm leading-4 font-light whitespace-nowrap text-gi-primary"
      >
        {t`© ${currentYear}`}
      </span>
      <div className="h-3 w-px shrink-0 bg-gi-primary/25" />
      <img
        src={myPoliticsLogo}
        alt={t`myPolitics`}
        width={122}
        height={20}
        className="h-5 w-auto"
      />
      <div className="h-3 w-px shrink-0 bg-gi-primary/25" />
      <a
        href={PATHS.generacjaInnowacja}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative flex h-5 items-center transition-opacity before:absolute before:-inset-3 duration-200 hover:opacity-70 motion-reduce:transition-none ${FOCUS_CLASS_NAME}`}
      >
        <img
          src={giLogo}
          alt={t`Generacja Innowacja`}
          width={50}
          height={20}
          className="h-5 w-auto"
        />
      </a>
    </div>
  );
};

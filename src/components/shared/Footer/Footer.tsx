import { useLingui } from "@lingui/react/macro";

import { FOOTER_COLUMNS } from "./Footer.constants";
import type { FooterProps } from "./Footer.types";
import { FooterColumn } from "./FooterColumn/FooterColumn";
import { FooterLeft } from "./FooterLeft/FooterLeft";
import { FooterSocials } from "./FooterSocials/FooterSocials";

// The footer of the app: who is behind it, and named columns with what it
// offers. The columns are equally wide and do not follow their labels, so a
// label that changes moves nothing beside it.
export const Footer = ({ columns = FOOTER_COLUMNS }: FooterProps) => {
  const { t } = useLingui();

  return (
    <footer className="w-full border-t border-[#d4e1e4] bg-background text-base leading-5 text-gi-primary">
      <div className="mx-auto box-content flex max-w-300 flex-col gap-6 px-4 py-8 md:px-8 lg:flex-row lg:justify-between lg:gap-6 lg:py-12 xl:gap-12">
        <div className="flex shrink-0 flex-col gap-6 md:flex-row md:items-center md:justify-between lg:flex-col lg:items-start lg:justify-start">
          <FooterLeft />
          <FooterSocials />
        </div>
        <nav
          aria-label={t`Nawigacja w stopce`}
          className="grid grid-cols-2 gap-x-4 gap-y-2 md:auto-cols-fr md:grid-flow-col md:grid-cols-none lg:max-w-200 lg:flex-1"
        >
          {columns.map(({ key, heading, items }) => (
            <FooterColumn key={key} heading={heading} items={items} />
          ))}
        </nav>
      </div>
    </footer>
  );
};

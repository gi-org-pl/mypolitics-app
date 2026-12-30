import { useLingui } from "@lingui/react";

import type { FooterColumnProps } from "./FooterColumn.types";
import { FooterColumnItem } from "./FooterColumnItem/FooterColumnItem";

// A heading and its items, one under another. A control may have nothing to
// offer; its line then goes too. A heading of two lines starts level with the
// headings beside it, and a word wider than the column breaks inside it.
export const FooterColumn = ({ heading, items }: FooterColumnProps) => {
  const { i18n } = useLingui();

  return (
    <div className="min-w-0 wrap-anywhere">
      <h2 className="py-3 font-bold md:pointer-fine:py-1.5">
        {i18n._(heading)}
      </h2>
      <ul className="flex flex-col items-start">
        {items.map((item) => (
          <li key={item.key} className="max-w-full empty:hidden">
            <FooterColumnItem item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

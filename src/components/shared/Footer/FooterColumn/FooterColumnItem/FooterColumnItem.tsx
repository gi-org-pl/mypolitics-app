import { useLingui } from "@lingui/react";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_ITEM_CLASS_NAME } from "@/constants/layout";

import type { FooterColumnItemProps } from "./FooterColumnItem.types";

export const FooterColumnItem = ({ item }: FooterColumnItemProps) => {
  const { i18n } = useLingui();

  if ("Control" in item) return <item.Control />;

  return (
    <Link
      to={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className={`${FOOTER_ITEM_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {i18n._(item.label)}
    </Link>
  );
};

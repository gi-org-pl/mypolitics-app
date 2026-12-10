import type { MessageDescriptor } from "@lingui/core";
import type { ReactNode, Ref } from "react";

export type HeaderNavEntry = {
  key: string;
  label: MessageDescriptor;
  path: string;
  icon: string;
  iconClassName: string;
  external?: boolean;
  isCurrent?: (pathname: string) => boolean; // for a section: its landing and every page under it
};

export type HeaderNavVariant = "bar" | "menu";

export type HeaderNavLook = {
  className: string;
  entries: HeaderNavEntry[];
};

export type HeaderNavProps = {
  variant: HeaderNavVariant;
  onNavigate: () => void;
  id?: string;
  ref?: Ref<HTMLElement>;
  children?: ReactNode; // after the entries: the account place of the phone menu
};

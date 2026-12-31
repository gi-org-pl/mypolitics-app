import type { MessageDescriptor } from "@lingui/core";
import type { ComponentType } from "react";

export interface FooterLink {
  key: string;
  label: MessageDescriptor;
  href: string;
  external?: boolean; // outside the app: opens in a new tab
}

// An item that is not a link: a control that draws itself, in the style of the
// links (`FOOTER_ITEM_CLASS_NAME`).
export interface FooterControl {
  key: string;
  Control: ComponentType;
}

export type FooterItem = FooterLink | FooterControl;

export interface FooterColumnContent {
  key: string;
  heading: MessageDescriptor;
  items: FooterItem[];
}

export interface FooterProps {
  columns?: FooterColumnContent[];
}

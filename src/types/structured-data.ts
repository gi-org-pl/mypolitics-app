// A block of structured data (JSON-LD, https://schema.org) as it goes into
// the head of a page.
export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLd
  | readonly JsonLdValue[];

export interface JsonLd {
  [key: string]: JsonLdValue;
}

// A page as structured data describes it: its name, what it is about and its
// address inside the site.
export interface JsonLdPage {
  name: string;
  description: string;
  path: string;
}

// One step of a breadcrumb trail: the name of a page and its address inside
// the site.
export interface BreadcrumbStep {
  name: string;
  path: string;
}

// One entry of a list of pages (an `ItemList`): its name and its address
// inside the site.
export interface ItemListEntry {
  name: string;
  path: string;
}

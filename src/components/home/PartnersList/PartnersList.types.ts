import type { MessageDescriptor } from "@lingui/core";

// An organisation of the wall: its name (a proper name, not translated), its
// logo and, when there is one, the page about our work together or about us.
// Without an official logo file good enough for the wall the tile shows the
// name. A square or stacked mark gets more height than a wordmark, or it
// reads as a dot next to them.
export interface Partner {
  title: string;
  logoUrl?: string;
  www?: string;
  isSquare?: boolean;
}

// How many logos of a group show before "Pokaż wszystkie", on a phone (three
// in a row) and from the tablet up (six in a row).
export interface PartnerVisibleCount {
  phone: number;
  desktop: number;
}

// A group of the wall under its own heading.
export interface PartnerSection {
  title: MessageDescriptor;
  partners: Partner[];
  visibleCount: PartnerVisibleCount;
}

export interface PartnersListProps {
  sections: PartnerSection[];
}

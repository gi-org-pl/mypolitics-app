import { ORGANIZATION_URL } from "@/constants/organization";

// The identifier the blocks of structured data refer to the organisation by.
export const toOrganizationId = (): string =>
  `${ORGANIZATION_URL}/#organization`;

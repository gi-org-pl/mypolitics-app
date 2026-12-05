import type { MessageDescriptor } from "@lingui/core";

import type { ConsentCategory } from "@/types/consent";

export interface ConsentPreferencesProps {
  titleId: string;
}

export interface ConsentCategoryDefinition {
  id: ConsentCategory;
  label: MessageDescriptor;
  description: MessageDescriptor;
}

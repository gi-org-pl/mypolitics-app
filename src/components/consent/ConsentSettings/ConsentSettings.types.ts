import type { MessageDescriptor } from "@lingui/core";

import type { ConsentCategory } from "@/types/consent";

export interface ConsentSettingsCategoryDefinition {
  id: ConsentCategory;
  label: MessageDescriptor;
  description: MessageDescriptor;
}

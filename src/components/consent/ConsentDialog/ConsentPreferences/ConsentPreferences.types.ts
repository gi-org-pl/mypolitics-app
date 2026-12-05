import type { MessageDescriptor } from "@lingui/core";

import type { OptionalConsentCategory } from "@/types/consent";

export interface ConsentPreferencesProps {
  titleId: string;
}

// A script of the preferences: its name and what it is used for.
export interface ConsentScriptDefinition {
  id: OptionalConsentCategory;
  name: string;
  description: MessageDescriptor;
}

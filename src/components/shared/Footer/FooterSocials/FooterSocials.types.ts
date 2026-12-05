import type { MessageDescriptor } from "@lingui/core";

import type { SocialPlatform } from "@/types/social";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
  icon: string;
  ariaLabel: MessageDescriptor;
}

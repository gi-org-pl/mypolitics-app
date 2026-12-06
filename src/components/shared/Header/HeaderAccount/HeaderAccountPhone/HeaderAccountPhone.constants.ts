import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { HEADER_PILL_CLASS_NAME } from "@/constants/header";

// An action of the account at the end of the phone menu - the moderation
// panel and signing out: a white pill with a hairline outline.
export const ACCOUNT_ACTION_CLASS_NAME = `${HEADER_PILL_CLASS_NAME} border-gi-light-primary/10 bg-white text-gi-light-primary hover:bg-gi-light-primary/10 ${FORCED_COLORS_BORDER_CLASS_NAME}`;

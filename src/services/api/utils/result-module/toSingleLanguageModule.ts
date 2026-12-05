import type { OwnResultModule } from "@/types/results";
import { pickTranslation } from "@/utils/text/pickTranslation";

// A record of the app's own list as the API would send it for one language:
// every text is the text of that language, and the settings stay as they are.
export const toSingleLanguageModule = (
  record: OwnResultModule,
  language: string,
) => ({
  ...record,
  copies: (record.copies ?? []).map(({ key, value }) => ({
    key,
    value: pickTranslation(value, language),
  })),
});

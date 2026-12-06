import type { MessageDescriptor } from "@lingui/core";

// The logo a quiz's landing page shows in place of its name, with the name it
// stands for, for a quiz whose name the API does not send.
export interface QuizLogo {
  url: string;
  name: MessageDescriptor;
}

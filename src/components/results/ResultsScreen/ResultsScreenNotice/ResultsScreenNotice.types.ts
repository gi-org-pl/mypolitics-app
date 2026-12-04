import type { MessageDescriptor } from "@lingui/core";

import type { ResultsNoticeStatus } from "../ResultsScreen.types";

export interface ResultsScreenNoticeProps {
  status: ResultsNoticeStatus;
  onRetry: () => void;
}

export interface ResultsNotice {
  title: MessageDescriptor; // the heading of the page
  line?: MessageDescriptor; // what to do about it
  canRetry: boolean;
}

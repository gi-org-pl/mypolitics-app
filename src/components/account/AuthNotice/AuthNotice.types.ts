export type AuthNoticeTone = "error" | "done";

export interface AuthNoticeAction {
  label: string;
  isBusy?: boolean; // its request is on the way: a press does nothing
  onPress: () => void;
}

export interface AuthNoticeProps {
  title: string;
  text?: string;
  tone?: AuthNoticeTone;
  action?: AuthNoticeAction;
}

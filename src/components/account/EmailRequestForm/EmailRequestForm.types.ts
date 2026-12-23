import type { FieldIssue } from "@/types/auth";

export interface EmailRequestFormProps {
  submitLabel: string;
  isSubmitting: boolean;
  emailIssue?: FieldIssue; // the API refused the address
  backHref?: string; // "Wróć do logowania" under the button
  onSubmit: (email: string) => void;
}

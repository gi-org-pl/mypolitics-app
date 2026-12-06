export interface EmailRequestFormProps {
  submitLabel: string;
  isSubmitting: boolean;
  backHref?: string; // "Wróć do logowania" under the button
  onSubmit: (email: string) => void;
}

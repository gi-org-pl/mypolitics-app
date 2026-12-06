export interface NewPasswordFormProps {
  label: string;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (password: string) => void;
}

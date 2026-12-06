export interface QuizEmptyStateProps {
  query: string; // the search that found nothing; empty when only the filters did
  onClear: () => void; // the search and every filter back to their defaults
}

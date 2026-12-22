export interface SurveyResultActionsProps {
  onSeeResults?: () => void; // absent = the full result cannot be opened yet
  onDownload?: () => void; // absent = there is no picture to download
  isDownloading?: boolean; // the picture is being made
}

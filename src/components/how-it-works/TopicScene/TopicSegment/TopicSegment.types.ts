import type { TopicShare } from "@/types/how-it-works";

export interface TopicSegmentProps {
  topic: TopicShare;
  color?: string;
  isPale: boolean; // another topic is picked
}

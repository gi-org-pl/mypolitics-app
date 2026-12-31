import type { TopicShare } from "@/types/how-it-works";
import type { Orientation } from "@/types/orientation";

export interface TopicBarProps {
  orientation: Orientation;
  before: number; // the percent with no important topic
  after: number; // the percent with the picked one
  topics: TopicShare[];
  pickedId?: string; // absent = no topic is picked, and one percent shows
}

import type { InsightPost, PublishedInsightPost } from "@/types/insight";
import { TIRUPPUR_TEXTILE_WEBSITES_INSIGHT } from "./insights/tiruppur-textile-websites";
import { UDUMALPET_PLATFORM_COMPARISON_INSIGHT } from "./insights/udumalpet-platform-comparison";

export { INSIGHTS_PAGE_COPY } from "./insights/copy";
export type { InsightPost, PublishedInsightPost } from "@/types/insight";

const ALL_INSIGHTS: readonly InsightPost[] = [
  TIRUPPUR_TEXTILE_WEBSITES_INSIGHT,
  UDUMALPET_PLATFORM_COMPARISON_INSIGHT,
];

export function isPublishedInsight(
  insight: InsightPost
): insight is PublishedInsightPost {
  return insight.status === "published";
}

/** Public article collection. Draft content must only be accessed through getInsight. */
export const INSIGHTS: readonly PublishedInsightPost[] = ALL_INSIGHTS.filter(isPublishedInsight);

export function getInsight(slug: string) {
  return ALL_INSIGHTS.find((insight) => insight.slug === slug);
}

import type { InsightPost, PublishedInsightPost } from "@/types/insight";
import { TIRUPPUR_TEXTILE_WEBSITES_INSIGHT } from "./insights/tiruppur-textile-websites";
import { UDUMALPET_PLATFORM_COMPARISON_INSIGHT } from "./insights/udumalpet-platform-comparison";
import { BUSINESS_WEBSITE_COST_TAMIL_NADU_INSIGHT } from "./insights/business-website-cost-tamil-nadu";

export { INSIGHTS_PAGE_COPY } from "./insights/copy";
export type { InsightPost, PublishedInsightPost } from "@/types/insight";

const ALL_INSIGHTS: readonly InsightPost[] = [
  TIRUPPUR_TEXTILE_WEBSITES_INSIGHT,
  UDUMALPET_PLATFORM_COMPARISON_INSIGHT,
  BUSINESS_WEBSITE_COST_TAMIL_NADU_INSIGHT,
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

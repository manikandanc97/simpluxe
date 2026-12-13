import type { AnimatedIconName } from "@/components/ui/animated-icon";

interface FooterCapabilityItem {
  label: string;
  icon: AnimatedIconName;
  id?: string;
}

interface FooterLocationItem {
  label: string;
  href: string;
}

export interface FooterData {
  navIcons: Record<string, AnimatedIconName>;
  capabilities: FooterCapabilityItem[];
  brandDescription: string;
  exploreTitle: string;
  capabilitiesTitle: string;
  locationsTitle: string;
  locations: FooterLocationItem[];
  connectTitle: string;
  ctaTitle: string;
  ctaDescription: string;
  copyrightText: string;
  privacyPolicyText: string;
  termsOfServiceText: string;
}

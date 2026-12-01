import { StaticIcon, type StaticIconName } from "@/components/ui/static-icon";
import { cn } from "@/lib/utils";

export type FooterIconName = Extract<
  StaticIconName,
  | "briefcase"
  | "github"
  | "globe"
  | "heart"
  | "home"
  | "info"
  | "instagram"
  | "laptop"
  | "layers"
  | "linkedin"
  | "mail"
  | "palette"
  | "phone"
  | "pencil"
  | "smartphone"
  | "twitter"
  | "youtube"
>;

interface FooterAnimatedIconProps {
  name: FooterIconName;
  className?: string;
  size?: number;
}

export function FooterAnimatedIcon({
  name,
  className,
  size = 16,
}: FooterAnimatedIconProps) {
  return <StaticIcon name={name} size={size} className={className} />;
}

interface FooterAnimatedBadgeProps {
  name: FooterIconName;
  isActive?: boolean;
  className?: string;
  size?: number;
}

export function FooterAnimatedBadge({
  name,
  isActive = false,
  className,
  size = 15,
}: FooterAnimatedBadgeProps) {
  return (
    <span
      data-slot="footer-icon-badge"
      className={cn(
        "size-8 rounded-full flex items-center justify-center shrink-0 border transition-colors",
        isActive
          ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
          : "bg-primary/10 text-primary border-primary/15 shadow-2xs group-hover:bg-primary group-hover:text-white group-hover:border-primary",
        className
      )}
      aria-hidden="true"
    >
      <FooterAnimatedIcon name={name} size={size} />
    </span>
  );
}

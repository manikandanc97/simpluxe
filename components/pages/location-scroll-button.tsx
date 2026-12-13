"use client";

import { ArrowDownIcon } from "@animateicons/react/lucide/arrow-down-icon";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

interface LocationScrollButtonProps {
  label: string;
  targetId: string;
}

export function LocationScrollButton({
  label,
  targetId,
}: LocationScrollButtonProps) {
  const handleClick = () => {
    const target = document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });

    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "border-white/30 bg-white/10 text-white shadow-none hover:border-white/50 hover:bg-white/15"
      )}
    >
      {label}
      <AnimatedIcon icon={ArrowDownIcon} size={16} />
    </button>
  );
}

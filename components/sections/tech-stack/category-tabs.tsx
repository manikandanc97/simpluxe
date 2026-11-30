import { TECH_CATEGORY_TABS_COPY } from "@/lib/data/tech-stack";

import { AnimatedIcon } from "@/components/ui/animated-icon";
import { CpuIcon } from "@animateicons/react/lucide/cpu-icon";
import { LaptopIcon } from "@animateicons/react/lucide/laptop-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { PaletteIcon } from "@animateicons/react/lucide/palette-icon";
import { SmartphoneIcon } from "@animateicons/react/lucide/smartphone-icon";
import { CATEGORIES, CATEGORY_ICONS, type Category } from "@/lib/data/tech-stack";
import { m as motion } from "motion/react";

const TECH_TAB_ICONS = {
  laptop: LaptopIcon,
  smartphone: SmartphoneIcon,
  cpu: CpuIcon,
  layers: LayersIcon,
  palette: PaletteIcon,
} as const;

const SPRING = { type: "spring" as const, stiffness: 340, damping: 28 };

interface CategoryTabsProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  categoryCounts: Record<string, number>;
}

export function CategoryTabs({
  activeCategory,
  onSelectCategory,
  categoryCounts,
}: CategoryTabsProps) {
  return (
    <div className="relative flex w-full justify-center">
      {/* Tabs Bar */}
      <div
        className="ts-tabs grid w-full max-w-lg grid-cols-2 items-center justify-center gap-1.5 sm:flex sm:max-w-none sm:flex-wrap sm:gap-2"
        role="group"
        aria-label={TECH_CATEGORY_TABS_COPY.technologyCategories}
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          const count = categoryCounts[cat] || 0;
          const Icon = CATEGORY_ICONS[cat];

          return (
            <button
              key={cat}
              aria-pressed={isActive}
              onClick={() => onSelectCategory(cat)}
              id={`tech-tab-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              className={`relative isolate px-3 sm:px-4.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/50 flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 w-full sm:w-auto ${
                isActive
                  ? "text-white shadow-lg shadow-primary-hover/25"
                  : "border border-slate-200/80 text-slate-600 bg-slate-50 hover:text-slate-900 hover:bg-slate-100/90 hover:border-slate-300"
              }`}
            >
              {/* Active tab background */}
              {isActive && (
                <motion.span
                  layoutId="tech-active-pill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-hover via-primary-hover to-primary-hover"
                  style={{ zIndex: -1 }}
                  transition={SPRING}
                />
              )}

              {/* Category Icon */}
              <AnimatedIcon
                icon={TECH_TAB_ICONS[Icon as keyof typeof TECH_TAB_ICONS] ?? LaptopIcon}
                size={15}
                className={`relative z-10 ${
                  isActive ? "text-white" : "text-slate-500"
                }`}
              />

              {/* Category Name */}
              <span className="relative z-10">{cat}</span>

              {/* Count Pill */}
              <span
                className={`relative z-10 text-xs font-medium px-2 py-0.5 rounded-full hidden sm:inline-block ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white text-slate-500 border border-slate-200/60"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

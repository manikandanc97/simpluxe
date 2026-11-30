"use client";

import { COMMAND_PALETTE_MODAL_COPY } from "@/lib/data/ui";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "@animateicons/react/lucide/search-icon";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

import { useLead } from "@/components/leads/lead-provider";
import { NAV_ITEMS } from "@/lib/data/layout";
import { cn } from "@/lib/utils";

import { AnimatedIcon } from "@/components/ui/animated-icon";
import { BriefcaseIcon } from "@animateicons/react/lucide/briefcase-icon";
import { HouseIcon } from "@animateicons/react/lucide/house-icon";
import { InfoIcon } from "@animateicons/react/lucide/info-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { LightbulbIcon } from "@animateicons/react/lucide/lightbulb-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { PencilIcon } from "@animateicons/react/lucide/pencil-icon";
import { SparklesIcon } from "@animateicons/react/lucide/sparkles-icon";

const CMD_NAV_ICONS = {
  "/": HouseIcon,
  "/creations": BriefcaseIcon,
  "/expertise": LayersIcon,
  "/lab": LightbulbIcon,
  "/inside": InfoIcon,
  "/insights": PencilIcon,
  "/connect": MailIcon,
} as const;

interface CommandPaletteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartProject?: () => void;
}

export function CommandPaletteModal({ open, onOpenChange, onStartProject }: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  const { openLead } = useLead();
  const listboxId = useId();

  // Handle open/close and query reset
  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  };

  const commands: { id: string; label: string; icon: typeof SparklesIcon; action: () => void }[] = [
    ...NAV_ITEMS.map((item) => ({
      id: `nav-${item.route.replace("/", "") || "home"}`,
      label: item.commandName,
      icon: CMD_NAV_ICONS[item.route as keyof typeof CMD_NAV_ICONS] || SparklesIcon,
      action: () => router.push(item.route),
    })),
    {
      id: "cmd-start-project",
      label: COMMAND_PALETTE_MODAL_COPY.startAProject,
      icon: SparklesIcon,
      action: () => {
        if (onStartProject) onStartProject();
        else openLead({ source: "navbar" });
      },
    },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const executeCommand = (cmd: (typeof commands)[number]) => {
    cmd.action();
    handleOpenChange(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const current = filtered[selectedIndex];
      if (current) {
        executeCommand(current);
      }
    }
  };

  const activeDescendantId = filtered[selectedIndex]?.id;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent data-animated-icon-target showCloseButton={false} className="sm:max-w-lg p-0 overflow-hidden gap-0">
        <DialogTitle className="sr-only">{COMMAND_PALETTE_MODAL_COPY.commandMenu}</DialogTitle>
        <div className="flex items-center gap-2 border-b border-border px-3">
          <AnimatedIcon icon={SearchIcon} className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
          <Input
            id="command-palette-input"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-activedescendant={activeDescendantId}
            placeholder={COMMAND_PALETTE_MODAL_COPY.typeACommandOrSearch}
            className="flex h-12 w-full border-0 bg-transparent py-4 text-sm outline-none shadow-none focus-visible:ring-0 focus-visible:border-0"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div
          id={listboxId}
          role="listbox"
          aria-label={COMMAND_PALETTE_MODAL_COPY.commands}
          className="max-h-72 overflow-y-auto p-2 flex flex-col gap-1"
        >
          {filtered.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground text-center">{COMMAND_PALETTE_MODAL_COPY.noResultsFound}</p>
          ) : (
            filtered.map((cmd, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  id={cmd.id}
                  data-analytics-cta={cmd.id === "cmd-start-project" ? "start_project" : undefined}
                  data-analytics-location={cmd.id === "cmd-start-project" ? "command_palette" : undefined}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => executeCommand(cmd)}
                  className={cn(
                    "group flex items-center px-4 py-2 text-sm rounded-sm transition-colors text-left w-full cursor-pointer select-none gap-2",
                    isSelected ? "bg-muted text-foreground font-medium" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  <AnimatedIcon
                    icon={cmd.icon}
                    size={15}
                    className={cn(
                      "shrink-0 transition-colors",
                      isSelected ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span>{cmd.label}</span>
                </div>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

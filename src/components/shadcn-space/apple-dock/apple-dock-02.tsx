"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Briefcase,
  FolderKanban,
  Home,
  Mail,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DockItem {
  id: string;
  icon: LucideIcon;
  label: string;
}

const dockItems: DockItem[] = [
  { id: "home", icon: Home, label: "Home" },
  { id: "projects", icon: FolderKanban, label: "Projects" },
  { id: "experience", icon: Briefcase, label: "Experience" },
  { id: "activity", icon: Activity, label: "Activity" },
  { id: "articles", icon: PenLine, label: "Articles" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export default function AppleDock02() {
  const [active, setActive] = useState(dockItems[0].id);

  // highlight whichever section sits nearest the top of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.5, 1] }
    );
    dockItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <TooltipProvider delayDuration={100}>
      <nav
        aria-label="Sections"
        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex h-14 w-max items-center justify-center gap-2 rounded-2xl border border-border bg-card/60 p-2 backdrop-blur-md">
          {dockItems.map(({ id, icon: Icon, label }) => (
            <Tooltip key={id}>
              <TooltipTrigger asChild>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={cn(
                    "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                    active === id
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active === id && (
                    <motion.span
                      layoutId="dock-active-bg"
                      className="absolute inset-0 rounded-full bg-accent/15"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className="relative z-10 h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" className="text-xs">
                {label}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </nav>
    </TooltipProvider>
  );
}

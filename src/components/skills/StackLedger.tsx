"use client";

import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types/types";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function StackLedger({
  categories,
  showFilter = false,
  allLabel = "All",
}: {
  categories: SkillCategory[];
  showFilter?: boolean;
  allLabel?: string;
}) {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    showFilter && selectedId !== "all"
      ? categories.filter((c) => c.id === selectedId)
      : categories;

  return (
    <div className="space-y-6">
      {showFilter && (
        <div
          role="tablist"
          aria-label="Stack categories"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={cn(
              "motion-press relative min-h-11 cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors sm:min-h-9",
              selectedId === "all"
                ? "border-accent text-accent-contrast"
                : "border-[var(--color-border)] bg-background-contrast text-secondary hover:border-[var(--color-border-strong)] hover:text-primary",
            )}
          >
            {selectedId === "all" && (
              <motion.span
                layoutId="skills-filter-pill"
                transition={SPRING_SNAPPY}
                aria-hidden="true"
                className="bg-accent absolute inset-0"
              />
            )}
            <span className="relative z-10">{allLabel}</span>
          </button>

          {categories.map((category) => {
            const isActive = selectedId === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(category.id)}
                className={cn(
                  "motion-press relative min-h-11 cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors sm:min-h-9",
                  isActive
                    ? "border-accent text-accent-contrast"
                    : "border-[var(--color-border)] bg-background-contrast text-secondary hover:border-[var(--color-border-strong)] hover:text-primary",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="bg-accent absolute inset-0"
                  />
                )}
                <span className="relative z-10">{category.title}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="motion-surface-hover grid gap-4 px-2 py-6 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              <div className="space-y-1.5 lg:col-span-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-accent-text font-mono text-xs tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-primary text-lg font-semibold tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <p className="text-secondary max-w-[48ch] text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="group/tokens flex flex-wrap gap-2 lg:col-span-7">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="text-primary border border-[var(--color-border)] bg-background px-2.5 py-1 font-mono text-xs transition-[opacity,border-color,background-color] duration-150 group-hover/tokens:opacity-45 hover:!opacity-100 hover:border-accent-text hover:bg-background-contrast"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

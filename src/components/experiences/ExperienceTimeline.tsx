"use client";

import type { ExperiencesData } from "@/types/types";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

export function ExperienceTimeline({
  work,
}: {
  work: ExperiencesData["work"];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative pl-6 md:pl-8">
      <div
        aria-hidden="true"
        className="bg-[var(--color-border)] absolute top-2 bottom-2 left-0 w-px"
      >
        <motion.div
          style={{ scaleY }}
          className="bg-accent h-full w-full origin-top"
        />
      </div>

      <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {work.map((job) => (
          <article
            key={job.id}
            className="motion-surface-hover relative grid gap-6 px-2 py-8 md:px-4 md:py-10 lg:grid-cols-12 lg:gap-10"
          >
            <span
              aria-hidden="true"
              className="bg-accent border-background absolute top-10 -left-[27px] size-2 border md:-left-[35px]"
            />

            <div className="space-y-1.5 font-mono text-xs tabular-nums lg:col-span-4">
              <p className="text-accent-text">{job.period}</p>
              <p className="text-tertiary">{job.location}</p>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div>
                <h3 className="text-primary text-2xl font-semibold tracking-tight">
                  {job.role}{" "}
                  <span className="text-secondary font-normal">
                    @ {job.company}
                  </span>
                </h3>
                <p className="text-secondary max-w-[65ch] pt-2 text-base leading-relaxed">
                  {job.summary}
                </p>
              </div>

              <ul className="space-y-2.5 text-sm leading-relaxed md:text-base">
                {job.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-secondary max-w-[65ch] border-l border-[var(--color-border-strong)] pl-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-tertiary pt-1 font-mono text-xs leading-relaxed">
                {job.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

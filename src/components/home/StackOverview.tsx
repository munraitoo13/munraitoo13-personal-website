import { Reveal } from "@/components/motion/MotionPrimitives";
import { StackLedger } from "@/components/skills/StackLedger";
import type { SkillCategory } from "@/types/types";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export async function StackOverview({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const t = await getTranslations("HomePage");
  const leadCategories = categories.slice(0, 3);

  return (
    <section className="border-b border-[var(--color-border)]">
      <div className="tui-rail px-6 py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-primary max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              {t("skillsSectionTitle")}
            </h2>
            <p className="text-tertiary text-sm">{t("skillsSectionLabel")}</p>
          </div>

          <Link
            href="/skills"
            className="group text-secondary hover:text-primary inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors"
          >
            <span>{t("viewAllSkills")}</span>
            <ArrowRight className="motion-arrow-right text-accent-text size-4" strokeWidth={1.75} />
          </Link>
        </div>

        <Reveal>
          <StackLedger categories={leadCategories} />
        </Reveal>
      </div>
    </section>
  );
}

import { buttonClasses } from "@/components/common/Button";
import { Header } from "@/components/common/Header";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { StackLedger } from "@/components/skills/StackLedger";
import { getSkillsData } from "@/data/skills";
import { resolveLocale } from "@/i18n/config";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";

export async function generateMetadata() {
  const t = await getTranslations("Metadata");

  return {
    title: t("skills"),
    description: t("skillsDesc"),
  };
}

export default async function Page() {
  const t = await getTranslations("skills");
  const locale = resolveLocale(await getLocale());
  const categories = getSkillsData(locale);

  return (
    <>
      <Header pageTitle={t("title")} pageDescription={t("description")} />

      <div className="tui-rail space-y-14 px-6 py-12 md:py-16">
        <Reveal>
          <StackLedger
            categories={categories}
            showFilter
            allLabel={locale === "pt-BR" ? "Todas" : "All"}
          />
        </Reveal>

        <section className="flex flex-col justify-between gap-6 border-t border-[var(--color-border)] pt-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <h2 className="text-primary text-xl font-semibold tracking-tight">
              {t("ctaTitle")}
            </h2>
            <p className="text-secondary max-w-[60ch] text-sm leading-relaxed">
              {t("ctaDescription")}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className={buttonClasses({ variant: "primary" })}
            >
              {t("contactCta")}
            </Link>

            <Link
              href="/projects"
              className={buttonClasses({ variant: "secondary" })}
            >
              {t("projectsCta")}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

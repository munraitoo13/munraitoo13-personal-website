import { buttonClasses } from "@/components/common/Button";
import { LiveClock } from "@/components/common/LiveClock";
import { HeroInteractiveBackdrop } from "@/components/home/HeroInteractiveBackdrop";
import { Magnetic } from "@/components/motion/MotionPrimitives";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";

export async function Header() {
  const t = await getTranslations("HomePage");
  const tNav = await getTranslations("NavBar");
  const locale = await getLocale();
  const isPt = locale === "pt-BR";

  const specs = isPt
    ? [
        "Belo Horizonte, BR",
        "Python · TypeScript · Go",
        "+3 anos em produção",
        "Aberto a vagas remotas",
      ]
    : [
        "Belo Horizonte, BR",
        "Python · TypeScript · Go",
        "3+ years production",
        "Open to remote roles",
      ];

  const systemsIndex = isPt
    ? [
        { code: "01", name: "Bravo ERP", role: "ERP B2B CFTV" },
        { code: "02", name: "Iara Chat", role: "Triagem IA Clínica" },
        { code: "03", name: "Vinheria DevSecOps", role: "Redes & CI/CD" },
      ]
    : [
        { code: "01", name: "Bravo ERP", role: "B2B CCTV ERP" },
        { code: "02", name: "Iara Chat", role: "Clinical AI Triage" },
        { code: "03", name: "Vinheria DevSecOps", role: "Net & CI/CD Lab" },
      ];

  return (
    <HeroInteractiveBackdrop>
      <div className="tui-rail border-white/25 px-6 pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-8">
            <h1 className="font-sans text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
              {t("presentation")}
            </h1>

            <p className="text-base font-medium text-white/95 sm:text-lg">
              {t("greetings")}
            </p>

            <p className="max-w-[60ch] text-base leading-relaxed text-white/95 sm:text-lg">
              <span>{t("aka")} </span>
              <span className="font-mono text-sm text-white">{t("nickname")}</span>
              <span>, {t("profession")}</span>
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic>
                <Link
                  href="/projects"
                  className={buttonClasses({ variant: "dark", size: "lg", className: "group" })}
                >
                  <span>{tNav("projects")}</span>
                  <ArrowRight className="motion-arrow-right size-4" strokeWidth={1.75} />
                </Link>
              </Magnetic>

              <Magnetic>
                <Link
                  href="/contact"
                  className={buttonClasses({ variant: "heroOutline", size: "lg" })}
                >
                  <span>{t("contact")}</span>
                </Link>
              </Magnetic>
            </div>
          </div>

          <aside className="hidden border border-white/25 bg-black/20 backdrop-blur-[2px] lg:col-span-4 lg:block">
            <div className="flex items-center justify-between border-b border-white/20 px-4 py-3 font-mono text-[11px] tracking-[0.08em] text-white/85 uppercase">
              <span>{isPt ? "Índice de Sistemas" : "System Index"}</span>
              <LiveClock className="inline-flex items-center gap-1.5 text-white" />
            </div>

            <div className="divide-y divide-white/15">
              {systemsIndex.map((item) => (
                <a
                  key={item.code}
                  href="#featured-projects"
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-white/10"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-white/70 tabular-nums">
                      {item.code}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-white/80">
                      {item.role}
                    </span>
                    <ArrowDownRight
                      className="size-3.5 text-white/70 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white"
                      strokeWidth={1.75}
                    />
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-white/25">
        <div className="tui-rail grid grid-cols-1 divide-y divide-white/20 border-white/25 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {specs.map((item, idx) => (
            <div
              key={item}
              className="flex items-center justify-between gap-3 px-6 py-3.5 font-mono text-xs text-white/95 transition-colors duration-150 hover:bg-white/5 sm:border-b lg:border-b-0"
            >
              <span>{item}</span>
              <span className="text-white/55 tabular-nums">0{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </HeroInteractiveBackdrop>
  );
}

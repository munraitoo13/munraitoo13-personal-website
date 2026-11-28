"use client";

import { CONTACT_EMAIL, RESUME_URL } from "@/constants/constants";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { setUserLocale } from "@/utils/userLocale";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileText,
  Globe,
  Hash,
  Search,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

type CommandItem = {
  id: string;
  group: "nav" | "action";
  label: string;
  hint: string;
  keywords: string[];
  icon: "nav" | "copy" | "resume" | "lang" | "repo";
  perform: () => void | Promise<void>;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();
  const locale = useLocale();
  const isPt = locale === "pt-BR";
  const tNav = useTranslations("NavBar");
  const tHome = useTranslations("HomePage");

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "nav",
        label: isPt ? "Início" : "Home",
        hint: "/",
        keywords: ["home", "inicio", "index"],
        icon: "nav",
        perform: () => {
          router.push("/");
          close();
        },
      },
      {
        id: "nav-projects",
        group: "nav",
        label: tNav("projects"),
        hint: "/projects",
        keywords: ["projects", "projetos", "bravo", "iara", "vinheria"],
        icon: "nav",
        perform: () => {
          router.push("/projects");
          close();
        },
      },
      {
        id: "nav-experiences",
        group: "nav",
        label: tNav("experiences"),
        hint: "/experiences",
        keywords: ["experiences", "experiencias", "work", "fiap", "deeper"],
        icon: "nav",
        perform: () => {
          router.push("/experiences");
          close();
        },
      },
      {
        id: "nav-skills",
        group: "nav",
        label: tNav("skills"),
        hint: "/skills",
        keywords: ["skills", "habilidades", "stack", "python", "typescript", "go"],
        icon: "nav",
        perform: () => {
          router.push("/skills");
          close();
        },
      },
      {
        id: "nav-blog",
        group: "nav",
        label: tNav("blog"),
        hint: "/blog",
        keywords: ["blog", "articles", "artigos", "mdx"],
        icon: "nav",
        perform: () => {
          router.push("/blog");
          close();
        },
      },
      {
        id: "nav-contact",
        group: "nav",
        label: tNav("contact"),
        hint: "/contact",
        keywords: ["contact", "contato", "email", "message"],
        icon: "nav",
        perform: () => {
          router.push("/contact");
          close();
        },
      },
      {
        id: "action-copy-email",
        group: "action",
        label: tHome("copyEmail"),
        hint: CONTACT_EMAIL,
        keywords: ["copy", "email", "copiar", "gmail"],
        icon: "copy",
        perform: async () => {
          try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            toast.success(tHome("copiedEmail"));
          } catch {
            toast.error(CONTACT_EMAIL);
          }
          close();
        },
      },
      {
        id: "action-resume",
        group: "action",
        label: tHome("resume"),
        hint: "PDF",
        keywords: ["resume", "curriculo", "cv", "pdf"],
        icon: "resume",
        perform: () => {
          window.open(RESUME_URL, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "action-lang",
        group: "action",
        label: isPt ? "Switch to English (EN)" : "Mudar para Português (PT)",
        hint: isPt ? "en-US" : "pt-BR",
        keywords: ["language", "idioma", "english", "portugues", "pt", "en"],
        icon: "lang",
        perform: async () => {
          await setUserLocale(isPt ? "en-US" : "pt-BR");
          router.refresh();
          close();
        },
      },
      {
        id: "repo-bravo",
        group: "action",
        label: "GitHub: Bravo ERP",
        hint: "munraitoo13/bravo-erp",
        keywords: ["github", "bravo", "erp", "repo"],
        icon: "repo",
        perform: () => {
          window.open(
            "https://github.com/munraitoo13/bravo-erp",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
      {
        id: "repo-iara",
        group: "action",
        label: "GitHub: Iara Chat",
        hint: "munraitoo13/iara-chat",
        keywords: ["github", "iara", "chat", "repo"],
        icon: "repo",
        perform: () => {
          window.open(
            "https://github.com/munraitoo13/iara-chat",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
      {
        id: "repo-vinheria",
        group: "action",
        label: "GitHub: Vinheria Agnello DevSecOps",
        hint: "munraitoo13/vinheria-agnello-devops",
        keywords: ["github", "vinheria", "devops", "spring", "repo"],
        icon: "repo",
        perform: () => {
          window.open(
            "https://github.com/munraitoo13/vinheria-agnello-devops",
            "_blank",
            "noopener,noreferrer",
          );
          close();
        },
      },
    ],
    [close, isPt, router, tHome, tNav],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.perform();
    }
  };

  const renderIcon = (type: CommandItem["icon"]) => {
    switch (type) {
      case "nav":
        return <Hash className="size-3.5" strokeWidth={1.75} />;
      case "copy":
        return <Copy className="size-3.5" strokeWidth={1.75} />;
      case "resume":
        return <FileText className="size-3.5" strokeWidth={1.75} />;
      case "lang":
        return <Globe className="size-3.5" strokeWidth={1.75} />;
      case "repo":
        return <Terminal className="size-3.5" strokeWidth={1.75} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isPt ? "Menu de comandos" : "Command menu"}
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            onClick={close}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="bg-background-contrast relative z-10 w-full max-w-xl border border-[var(--color-border-strong)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
              <Search className="text-tertiary size-4 shrink-0" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  isPt
                    ? "Navegar, copiar e-mail, abrir repositório..."
                    : "Navigate, copy email, open repository..."
                }
                className="text-primary placeholder:text-tertiary w-full bg-transparent font-sans text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                className="text-tertiary hover:text-primary border border-[var(--color-border)] px-2 py-0.5 font-mono text-[11px]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-tertiary px-3 py-6 text-center font-mono text-xs">
                  {isPt ? "Nenhum comando encontrado." : "No matching commands."}
                </p>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => item.perform()}
                        className={cn(
                          "relative flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-3 py-2 text-left transition-colors duration-100",
                          isSelected ? "text-primary" : "text-secondary",
                        )}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="cmd-active-item"
                            transition={SPRING_SNAPPY}
                            aria-hidden="true"
                            className="bg-surface border-l-accent absolute inset-0 border-l-2"
                          />
                        )}

                        <span className="relative z-10 flex items-center gap-3 text-sm font-medium">
                          <span
                            className={cn(
                              isSelected ? "text-accent-text" : "text-tertiary",
                            )}
                          >
                            {renderIcon(item.icon)}
                          </span>
                          <span>{item.label}</span>
                        </span>

                        <span className="text-tertiary relative z-10 flex items-center gap-2 font-mono text-xs">
                          <span className="hidden sm:inline">{item.hint}</span>
                          {item.icon === "repo" || item.icon === "resume" ? (
                            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                          ) : item.icon === "copy" ? (
                            <Check className="size-3 opacity-0" strokeWidth={1.75} />
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="text-tertiary flex items-center justify-between border-t border-[var(--color-border)] px-4 py-2.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="size-3" strokeWidth={1.75} />
                <span>{isPt ? "↑↓ navegar · Enter executar" : "↑↓ navigate · Enter run"}</span>
              </span>
              <span>munraitoo13.dev</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

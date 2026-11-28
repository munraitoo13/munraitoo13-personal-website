"use client";

import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AlertCircle, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
};

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  className,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "motion-press bg-background text-secondary hover:border-accent-text hover:text-primary inline-flex min-h-11 cursor-pointer items-center gap-2 border border-[var(--color-border)] px-3.5 py-2 font-mono text-xs",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "copied" ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="inline-flex items-center gap-2"
          >
            <Check className="text-accent-text size-3.5" strokeWidth={1.75} />
            <span>{copiedLabel}</span>
          </motion.span>
        ) : status === "error" ? (
          <motion.span
            key="error"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="inline-flex items-center gap-2"
          >
            <AlertCircle className="text-accent-text size-3.5" strokeWidth={1.75} />
            <span>{email}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(2px)" }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="inline-flex items-center gap-2"
          >
            <Copy className="size-3.5" strokeWidth={1.75} />
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

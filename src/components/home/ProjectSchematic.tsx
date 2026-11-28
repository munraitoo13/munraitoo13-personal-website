"use client";

import type { Locale } from "@/i18n/config";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Play, Square } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type SchematicNode = {
  id: string;
  code: string;
  title: string;
  tech: string;
  wire: string;
  traceLog: string;
  detail: string;
};

type SchematicSpec = {
  title: string;
  runLabel: string;
  stopLabel: string;
  nodes: SchematicNode[];
};

const SCHEMATICS: Record<string, Record<Locale, SchematicSpec>> = {
  "bravo-erp": {
    "en-US": {
      title: "Architecture Flow",
      runLabel: "Run Trace",
      stopLabel: "Stop",
      nodes: [
        {
          id: "client",
          code: "01",
          title: "Tenant Portal",
          tech: "Next.js · TS",
          wire: "12ms · HTTPS",
          traceLog: "[01] POST /api/v1/quotes/approve -> 202 Accepted (12ms)",
          detail:
            "Multi-tenant B2B workspace with role-scoped views for quotes, inventory, and field work orders.",
        },
        {
          id: "api",
          code: "02",
          title: "Sizing & RBAC API",
          tech: "FastAPI · SQLAlchemy",
          wire: "38ms · RBAC",
          traceLog: "[02] verify_tenant_rbac(org_id=42) -> 200 OK (38ms)",
          detail:
            "Deterministic hybrid CCTV sizing engine and tenant-isolated endpoints with strict RBAC guards.",
        },
        {
          id: "db",
          code: "03",
          title: "Atomic Ledger",
          tech: "PostgreSQL · Redis",
          wire: "9ms · FOR UPDATE",
          traceLog: "[03] SELECT stock FOR UPDATE -> reserved 16ch NVR (9ms)",
          detail:
            "Pessimistic row locking on stock reservation prevents overselling during concurrent quote approvals.",
        },
        {
          id: "worker",
          code: "04",
          title: "Async PDF & Vault",
          tech: "Taskiq · MinIO",
          wire: "async · SHA-256",
          traceLog: "[04] taskiq.pdf_sign -> sha256:9f82c1 stored in MinIO",
          detail:
            "Background worker generates SHA-256 verifiable PDF quotes and schedules 11-month warranty alerts.",
        },
      ],
    },
    "pt-BR": {
      title: "Fluxo de Arquitetura",
      runLabel: "Simular Fluxo",
      stopLabel: "Parar",
      nodes: [
        {
          id: "client",
          code: "01",
          title: "Portal Tenant",
          tech: "Next.js · TS",
          wire: "12ms · HTTPS",
          traceLog: "[01] POST /api/v1/quotes/approve -> 202 Accepted (12ms)",
          detail:
            "Workspace B2B multi-tenant com visões por perfil para orçamentos, estoque e ordens de serviço.",
        },
        {
          id: "api",
          code: "02",
          title: "API & Motor CFTV",
          tech: "FastAPI · SQLAlchemy",
          wire: "38ms · RBAC",
          traceLog: "[02] verify_tenant_rbac(org_id=42) -> 200 OK (38ms)",
          detail:
            "Motor determinístico de dimensionamento híbrido e endpoints isolados por tenant com RBAC.",
        },
        {
          id: "db",
          code: "03",
          title: "Ledger Atômico",
          tech: "PostgreSQL · Redis",
          wire: "9ms · FOR UPDATE",
          traceLog: "[03] SELECT stock FOR UPDATE -> NVR 16ch reservado (9ms)",
          detail:
            "Reserva de estoque com pessimistic locking elimina concorrência em aprovações simultâneas.",
        },
        {
          id: "worker",
          code: "04",
          title: "Worker PDF & MinIO",
          tech: "Taskiq · MinIO",
          wire: "async · SHA-256",
          traceLog: "[04] taskiq.pdf_sign -> sha256:9f82c1 salvo no MinIO",
          detail:
            "Pipeline assíncrono gera PDFs verificáveis por SHA-256 e agenda alertas de garantia de 11 meses.",
        },
      ],
    },
  },
  "iara-chat": {
    "en-US": {
      title: "Architecture Flow",
      runLabel: "Run Trace",
      stopLabel: "Stop",
      nodes: [
        {
          id: "chat",
          code: "01",
          title: "Patient Chat",
          tech: "Next.js · React",
          wire: "14ms · SSE",
          traceLog: "[01] intake.message -> session_id=clinic_08 (14ms)",
          detail:
            "Calm, white-label clinical intake interface separated from internal clinic operations.",
        },
        {
          id: "guard",
          code: "02",
          title: "0-Token Guardrails",
          tech: "FastAPI · Rules",
          wire: "3ms · 0 tokens",
          traceLog: "[02] guardrail.check(protocol) -> PASS 0 tokens (3ms)",
          detail:
            "Deterministic router validates intent, protocol codes, and clinic hours before any LLM call.",
        },
        {
          id: "ai",
          code: "03",
          title: "AI & Handoff Sync",
          tech: "Vercel AI Gateway",
          wire: "140ms · Stream",
          traceLog: "[03] gateway.stream -> handoff ready for staff sync (140ms)",
          detail:
            "Streams triage responses and yields control to live clinic staff without losing session state.",
        },
        {
          id: "lgpd",
          code: "04",
          title: "LGPD Vault",
          tech: "SQLModel · Audit",
          wire: "11ms · Audit",
          traceLog: "[04] audit.commit -> schedule updated + LGPD compliant",
          detail:
            "Protocol-based rescheduling paired with one-click self-service patient data erasure.",
        },
      ],
    },
    "pt-BR": {
      title: "Fluxo de Arquitetura",
      runLabel: "Simular Fluxo",
      stopLabel: "Parar",
      nodes: [
        {
          id: "chat",
          code: "01",
          title: "Chat do Paciente",
          tech: "Next.js · React",
          wire: "14ms · SSE",
          traceLog: "[01] intake.message -> session_id=clinic_08 (14ms)",
          detail:
            "Interface white-label acolhedora de triagem clínica separada do painel operacional da clínica.",
        },
        {
          id: "guard",
          code: "02",
          title: "Guardrails 0-Token",
          tech: "FastAPI · Regras",
          wire: "3ms · 0 tokens",
          traceLog: "[02] guardrail.check(protocol) -> PASS 0 tokens (3ms)",
          detail:
            "Roteador determinístico valida intenção, protocolos e horários antes de acionar o modelo.",
        },
        {
          id: "ai",
          code: "03",
          title: "IA & Handoff",
          tech: "Vercel AI Gateway",
          wire: "140ms · Stream",
          traceLog: "[03] gateway.stream -> handoff sincronizado ao vivo (140ms)",
          detail:
            "Streaming de triagem com transferência instantânea para atendente humano sem perda de contexto.",
        },
        {
          id: "lgpd",
          code: "04",
          title: "Cofre LGPD",
          tech: "SQLModel · Audit",
          wire: "11ms · Audit",
          traceLog: "[04] audit.commit -> agenda atualizada + conformidade LGPD",
          detail:
            "Reagendamento por protocolo com exclusão self-service de dados do paciente em 1 clique.",
        },
      ],
    },
  },
  "vinheria-agnello-devops": {
    "en-US": {
      title: "Architecture Flow",
      runLabel: "Run Trace",
      stopLabel: "Stop",
      nodes: [
        {
          id: "net",
          code: "01",
          title: "Internal DNS/DHCP",
          tech: "dnsmasq · Docker",
          wire: "1ms · UDP/53",
          traceLog: "[01] dnsmasq.resolve api.vinheria.local -> 172.20.0.12 (1ms)",
          detail:
            "Isolated container subnet with custom internal DNS resolution and deterministic IP allocation.",
        },
        {
          id: "edge",
          code: "02",
          title: "TLS 1.3 Gateway",
          tech: "Nginx · HTTPS",
          wire: "4ms · TLS 1.3",
          traceLog: "[02] nginx.tls13_handshake -> cipher AES_256_GCM (4ms)",
          detail:
            "Reverse proxy terminates TLS 1.3 at the edge and routes traffic to upstream microservices.",
        },
        {
          id: "svc",
          code: "03",
          title: "Auth & Services",
          tech: "Spring Boot · JWT",
          wire: "22ms · RBAC",
          traceLog: "[03] spring.jwt_filter -> ROLE_ADMIN authorized (22ms)",
          detail:
            "Java 21 microservices enforce stateless JWT authentication and granular RBAC policies.",
        },
        {
          id: "cicd",
          code: "04",
          title: "JCasC & Inspection",
          tech: "Jenkins · Wireshark",
          wire: "CI · Pcap",
          traceLog: "[04] jenkins.jcasc -> build green + pcap encrypted verified",
          detail:
            "Declarative Jenkins pipelines automate builds while Wireshark verifies encrypted packet flows.",
        },
      ],
    },
    "pt-BR": {
      title: "Fluxo de Arquitetura",
      runLabel: "Simular Fluxo",
      stopLabel: "Parar",
      nodes: [
        {
          id: "net",
          code: "01",
          title: "DNS/DHCP Interno",
          tech: "dnsmasq · Docker",
          wire: "1ms · UDP/53",
          traceLog: "[01] dnsmasq.resolve api.vinheria.local -> 172.20.0.12 (1ms)",
          detail:
            "Sub-rede containerizada com resolução DNS interna e alocação determinística via DHCP.",
        },
        {
          id: "edge",
          code: "02",
          title: "Gateway TLS 1.3",
          tech: "Nginx · HTTPS",
          wire: "4ms · TLS 1.3",
          traceLog: "[02] nginx.tls13_handshake -> cipher AES_256_GCM (4ms)",
          detail:
            "Proxy reverso realiza terminação TLS 1.3 na borda e roteia tráfego aos microsserviços.",
        },
        {
          id: "svc",
          code: "03",
          title: "Serviços & JWT",
          tech: "Spring Boot · RBAC",
          wire: "22ms · RBAC",
          traceLog: "[03] spring.jwt_filter -> ROLE_ADMIN autorizado (22ms)",
          detail:
            "Microsserviços em Java 21 aplicam autenticação stateless via JWT e controle de acesso RBAC.",
        },
        {
          id: "cicd",
          code: "04",
          title: "JCasC & Wireshark",
          tech: "Jenkins · Pacotes",
          wire: "CI · Pcap",
          traceLog: "[04] jenkins.jcasc -> build verde + tráfego cifrado validado",
          detail:
            "Pipelines declarativos no Jenkins automatizam entrega com inspeção de pacotes no Wireshark.",
        },
      ],
    },
  },
};

export function ProjectSchematic({
  projectId,
  locale,
  compact = false,
}: {
  projectId: string;
  locale: Locale;
  compact?: boolean;
}) {
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [isTracing, setIsTracing] = useState(false);

  const spec = SCHEMATICS[projectId]?.[locale] ?? SCHEMATICS[projectId]?.["en-US"];

  useEffect(() => {
    setIsTracing(false);
    setActiveNodeIdx(0);
  }, [projectId]);

  useEffect(() => {
    if (!isTracing || !spec) return;

    const timer = window.setInterval(() => {
      setActiveNodeIdx((prev) => {
        if (prev >= spec.nodes.length - 1) {
          setIsTracing(false);
          return prev;
        }
        return prev + 1;
      });
    }, 750);

    return () => window.clearInterval(timer);
  }, [isTracing, spec]);

  if (!spec) return null;

  const activeNode = spec.nodes[activeNodeIdx] ?? spec.nodes[0];

  const handleToggleTrace = () => {
    if (isTracing) {
      setIsTracing(false);
      return;
    }
    setActiveNodeIdx(0);
    setIsTracing(true);
  };

  const handleInspectNode = (idx: number) => {
    setIsTracing(false);
    setActiveNodeIdx(idx);
  };

  return (
    <div className="bg-background border border-[var(--color-border)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-tertiary font-mono text-[11px] uppercase tracking-[0.08em]">
            {spec.title}
          </span>
          <span className="text-accent-text font-mono text-[11px] tabular-nums">
            {activeNode.code} / 0{spec.nodes.length}
          </span>
        </div>

        <button
          type="button"
          onClick={handleToggleTrace}
          className={cn(
            "motion-press inline-flex min-h-11 cursor-pointer items-center gap-1.5 border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors sm:min-h-8",
            isTracing
              ? "border-accent-text bg-accent text-accent-contrast"
              : "border-[var(--color-border-strong)] bg-background-contrast text-primary hover:border-accent-text hover:text-accent-text",
          )}
        >
          {isTracing ? (
            <>
              <Square className="size-3 fill-current" strokeWidth={1.75} />
              <span>{spec.stopLabel}</span>
            </>
          ) : (
            <>
              <Play className="size-3 fill-current" strokeWidth={1.75} />
              <span>{spec.runLabel}</span>
            </>
          )}
        </button>
      </div>

      <div
        className={cn(
          "grid gap-2",
          compact
            ? "grid-cols-2 sm:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
        )}
      >
        {spec.nodes.map((node, idx) => {
          const isSelected = idx === activeNodeIdx;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleInspectNode(idx)}
              onMouseEnter={() => handleInspectNode(idx)}
              className={cn(
                "motion-press-subtle relative flex min-h-11 cursor-pointer flex-col justify-between gap-2 border p-2.5 text-left transition-colors duration-150",
                isSelected
                  ? "border-accent-text/70 bg-background-contrast"
                  : "border-[var(--color-border)] bg-transparent hover:border-[var(--color-border-strong)] hover:bg-background-contrast/40",
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={`schematic-active-${projectId}`}
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="bg-accent absolute top-0 right-0 left-0 h-[2px]"
                />
              )}

              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className={isSelected ? "text-accent-text" : "text-tertiary"}>
                  {node.code}
                </span>
                <span className="text-tertiary truncate">{node.wire}</span>
              </div>

              <div className="space-y-0.5">
                <span
                  className={cn(
                    "block text-xs font-medium leading-snug",
                    isSelected ? "text-primary" : "text-secondary",
                  )}
                >
                  {node.title}
                </span>
                <span className="text-tertiary block font-mono text-[10px]">
                  {node.tech}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 space-y-2 border-t border-[var(--color-border)] pt-2.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            className="space-y-1.5"
          >
            <p className="text-accent-text bg-background-contrast border border-[var(--color-border)] px-2.5 py-1.5 font-mono text-[11px] leading-snug">
              {activeNode.traceLog}
            </p>
            <p className="text-secondary text-xs leading-relaxed">
              <span className="text-primary font-mono">{activeNode.title}:</span>{" "}
              {activeNode.detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

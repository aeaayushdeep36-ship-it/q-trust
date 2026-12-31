"use client";

/**
 * Operator access UI.
 *
 * The same-origin proxy refuses the money/state-mutating surface (relayer
 * submissions, workspace writes, webhook mutations, credential issuance)
 * unless the caller presents its own credential — see
 * `lib/api-route-policy.ts`. Server-side scans, the AI planner, evidence
 * creation, GPU analysis and estate statistics likewise require an operator
 * key; only verification, risk scoring, stateless analysis and the migration
 * roadmap are open to every visitor and never need this panel.
 * Before this component the affected controls simply failed with an opaque
 * 403; they now render either a proactive "Operator access" panel or an
 * in-context prompt.
 *
 * CREDENTIAL HANDLING
 * -------------------
 * Saving a key first tries to EXCHANGE it for a short-lived session token
 * (`lib/operator-session.ts`): the raw key is presented exactly once and never
 * stored, and the browser keeps only the session. If the session service is
 * unavailable, saving falls back to today's behaviour and keeps the raw key in
 * this tab's `sessionStorage`. Either way the credential is never rendered
 * back in full and is never sent anywhere except the same-origin proxy.
 */
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusPill } from "@/components/ui/status-pill";
import { useOperatorKey } from "@/hooks/use-operator-key";
import { useOperatorSession } from "@/hooks/use-operator-session";
import { clearOperatorSession, exchangeOperatorKey } from "@/lib/operator-session";
import { setOperatorKey } from "@/lib/operator-key";

/** Mask a stored key so it is identifiable without being disclosed in full. */
function maskKey(key: string): string {
  if (key.length <= 8) return "•".repeat(key.length);
  return `${key.slice(0, 4)}…${key.slice(-4)}`;
}

/** Honest, tone-tagged outcome text for the last save/clear action. */
interface Feedback {
  tone: "success" | "error";
  message: string;
}

function KeyField({
  onSaved,
  surface = "light",
}: {
  onSaved?: () => void;
  surface?: "light" | "dark";
}) {
  const isDark = surface === "dark";
  const keyId = useId();
  const helpId = `${keyId}-help`;
  const statusId = `${keyId}-status`;
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const current = useOperatorKey();
  const session = useOperatorSession();

  async function save() {
    const trimmed = draft.trim();
    if (!trimmed || pending) return;
    setPending(true);
    setFeedback(null);
    try {
      const result = await exchangeOperatorKey(trimmed);
      if (result.ok) {
        // The session now carries access; drop any raw key so it does not
        // linger as a second, stronger credential. (exchangeOperatorKey also
        // clears it — this keeps the invariant if the store changes later.)
        setOperatorKey("");
        setDraft("");
        setFeedback({
          tone: "success",
          message: "Session started for this tab — your key was not stored.",
        });
        onSaved?.();
      } else if (result.reason === "rejected") {
        // The server saw the key and refused it. Persist nothing — a stored
        // rejected key would just make every privileged call fail with an
        // opaque backend error instead of this honest one.
        setFeedback({
          tone: "error",
          message: "The server rejected this key. Check that it is valid and not revoked.",
        });
      } else {
        // Session service unavailable (older backend, 503, network): fall back
        // to keeping the raw key in this tab's sessionStorage, exactly the
        // pre-session behaviour.
        setOperatorKey(trimmed);
        setDraft("");
        setFeedback({
          tone: "success",
          message: "Session service unavailable — key kept in this tab's storage instead.",
        });
        onSaved?.();
      }
    } finally {
      setPending(false);
    }
  }

  function clear() {
    setOperatorKey(null);
    clearOperatorSession();
    setFeedback(null);
    onSaved?.();
  }

  const hasCredential = Boolean(session) || Boolean(current);

  return (
    <div className="mt-3">
      <label
        htmlFor={keyId}
        className={`block text-micro font-medium ${isDark ? "text-night-ink" : "text-neutral"}`}
      >
        Q-Trust API key
      </label>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <Input
          id={keyId}
          type="password"
          name="qtrust-operator-key"
          autoComplete="off"
          spellCheck={false}
          aria-describedby={helpId}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void save();
            }
          }}
          placeholder={
            session
              ? "Session active"
              : current
                ? `Stored: ${maskKey(current)}`
                : "Paste your API key"
          }
          className={`max-w-xs font-mono ${
            isDark
              ? "border-night-edge bg-night-raised text-night-ink ring-offset-night placeholder:text-night-ink-soft focus-visible:border-quantum focus-visible:ring-quantum/25"
              : ""
          }`}
        />
        <Button
          size="sm"
          onClick={() => void save()}
          disabled={!draft.trim() || pending}
          className={
            isDark
              ? "bg-quantum text-night hover:bg-quantum-soft focus-visible:ring-quantum"
              : undefined
          }
        >
          {pending ? "Exchanging…" : "Save key"}
        </Button>
        {hasCredential ? (
          <Button
            size="sm"
            variant="ghost"
            onClick={clear}
            className={
              isDark
                ? "text-night-ink-soft hover:bg-white/10 hover:text-night-ink focus-visible:ring-quantum"
                : undefined
            }
          >
            Clear
          </Button>
        ) : null}
      </div>
      <p
        id={helpId}
        className={`mt-2 max-w-prose text-micro leading-5 ${
          isDark ? "text-night-ink-soft" : "text-muted-foreground"
        }`}
      >
        Your key is exchanged once for a short-lived session token and is not stored in
        the browser; the token is sent to the same-origin API proxy and forwarded as the
        backend{" "}
        <code
          className={`rounded px-1 ${
            isDark ? "bg-night-raised text-night-ink" : "bg-neutral-surface"
          }`}
        >
          x-api-key
        </code>. If the
        session service is unavailable, the key is kept in this tab&rsquo;s session
        storage only. The server-side admin key is never used for privileged routes, so
        each operator should use their own key.
      </p>
      {feedback ? (
        <p
          id={statusId}
          role={feedback.tone === "error" ? "alert" : "status"}
          className={`mt-2 text-micro font-medium ${feedback.tone === "error" ? (isDark ? "text-night-danger" : "text-danger") : (isDark ? "text-night-success" : "text-success")}`}
        >
          {feedback.message}
        </p>
      ) : null}
    </div>
  );
}

/** Collapsible settings panel, for pages that offer several privileged actions. */
export function OperatorAccessPanel({
  defaultOpen = false,
  variant = "card",
}: {
  defaultOpen?: boolean;
  /**
   * `card` — a full bordered block, for operator-facing pages where privileged
   * actions are the point (`/dashboard`, `/vendors`).
   *
   * `strip` — a single 40px row with the explanation behind a disclosure, for
   * the public surface. On `/scanner` the card variant sat *above* the tool and
   * was the first thing a visitor saw, which read as "this product needs a key"
   * when in fact nothing on the page does. The strip states the opposite —
   * public surface, key optional — and still opens the same field.
   */
  variant?: "card" | "strip";
}) {
  const current = useOperatorKey();
  const session = useOperatorSession();
  const hasCredential = Boolean(session) || Boolean(current);
  const credentialLabel = session ? "session active" : current ? "key set" : "optional";

  if (variant === "strip") {
    return (
      <details className="group">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-canvas-raised/90 px-3.5 py-1.5 text-micro font-medium text-muted-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-sm transition hover:border-qtrust-600/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 [&::-webkit-details-marker]:hidden">
          <span
            className={`h-1.5 w-1.5 rounded-full ${hasCredential ? "bg-success" : "bg-muted-foreground"}`}
            aria-hidden="true"
          />
          <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-foreground">
            Operator access
          </span>
          <span aria-hidden="true" className="text-border">|</span>
          <span className="font-mono text-label uppercase tracking-[0.1em]">
            {hasCredential ? credentialLabel : "optional"}
          </span>
        </summary>
        <div className="relative mt-3 overflow-hidden rounded-xl border border-border bg-canvas-raised p-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-qtrust-500/45 to-transparent"
          />
          <p className="max-w-prose text-micro leading-6 text-muted-foreground">
            Server-side scans, the AI planner, evidence creation, GPU analysis,
            relayer submissions, workspace writes, webhook mutations and
            credential issuance require the caller&rsquo;s own key. Public
            verification, risk scoring, stateless analysis and the migration
            roadmap are open to every visitor and need no key.
          </p>
          <KeyField />
        </div>
      </details>
    );
  }

  return (
    <details
      open={defaultOpen}
      className="relative overflow-hidden rounded-xl border border-border bg-canvas-raised p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-qtrust-500/45 to-transparent"
      />
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 [&::-webkit-details-marker]:hidden">
        <span className="inline-flex items-center gap-2">
          <span className="font-mono text-label font-semibold uppercase tracking-[0.16em] text-qtrust-800">
            OPERATOR.VAULT
          </span>
          <span aria-hidden="true" className="text-border">/</span>
          <span>Operator access</span>
        </span>
        <StatusPill tone={hasCredential ? "success" : "neutral"}>
          {hasCredential ? credentialLabel : "no key"}
        </StatusPill>
      </summary>
      <p className="mt-3 max-w-prose text-micro leading-6 text-muted-foreground">
        Server-side scans, the AI planner, evidence creation, GPU analysis,
        relayer submissions, workspace writes, webhook mutations and credential
        issuance require the caller&rsquo;s own key. Public verification, risk
        scoring, stateless analysis and the migration roadmap are open to every
        visitor and need no key.
      </p>
      <KeyField />
    </details>
  );
}

/**
 * In-context prompt shown when a privileged action was attempted without a
 * credential (or with one the backend refused). Saving the key calls
 * `onSaved`, so callers can immediately retry.
 */
export function OperatorAccessInline({
  endpoint,
  onSaved,
  surface = "light",
}: {
  endpoint: string;
  onSaved?: () => void;
  surface?: "light" | "dark";
}) {
  const current = useOperatorKey();
  const isDark = surface === "dark";
  return (
    <div
      role="alert"
      data-tone="warning"
      className={`mt-3 rounded-lg border p-3 text-micro ${
        isDark
          ? "border-night-warning/30 bg-night-warning-surface text-night-warning"
          : "border-warning-border bg-warning-surface text-warning"
      }`}
    >
      <p className="font-semibold">Operator access required</p>
      <p className="mt-1 leading-5">
        <code
          className={`rounded px-1 font-mono ${
            isDark ? "bg-night-raised text-night-ink" : "bg-card/70"
          }`}
        >
          {endpoint}
        </code>{" "}
        requires caller-supplied operator credentials, so it needs an API key. Add your Q-Trust API
        key to continue, or call the API directly with your own key.
      </p>
      {current ? (
        <p className="mt-2 leading-5">
          A key is already set for this tab, so the request was rejected by the backend.
          Check that the key is valid and not revoked.
        </p>
      ) : (
        <KeyField onSaved={onSaved} surface={surface} />
      )}
    </div>
  );
}

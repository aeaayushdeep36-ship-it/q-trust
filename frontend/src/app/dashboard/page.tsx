/**
 * Org dashboard — migration progress, latest audit result, asset list.
 * Uses the connected wallet (wagmi/RainbowKit) for the org address.
 * Role-aware: shows onboarding wizard for new orgs, dashboard for existing ones.
 *
 * Visual layer: composed from the shared app primitives (`PageHero`, `Panel`,
 * `SectionHeading`, `StatusPill`, `EmptyState`) using semantic Q-Trust tokens
 * so this page shares an architectural instrument vocabulary with `/scanner`.
 * See `components/ui/panel.tsx` for the hierarchy rules.
 */
"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useQuery } from "@tanstack/react-query";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useUserRole } from "@/hooks/use-user-role";
import { GateLoading, WalletGate, useGateTimeout, useMounted } from "@/components/wallet-gate";
import { ShieldCheckIcon, XCircleIcon, ClockIcon, ArrowRightIcon } from "@/app/icons";
import { fetchOrgMigrations, fetchOrgAssets, fetchAssetVerification } from "@/lib/api";
import { OperatorAccessPanel } from "@/components/operator-access";
import { PageHero } from "@/components/ui/page-hero";
import {
  Panel,
  PanelBody,
  SectionHeading,
} from "@/components/ui/panel";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/state";

const PlanningPanel = dynamic(
  () => import("@/components/planning-panel").then((m) => m.PlanningPanel),
  {
    ssr: false,
    loading: () => <PanelSkeleton rows={3} />,
  },
);

const SideChannelPanel = dynamic(() => import("@/components/side-channel-panel"), { ssr: false });
const QuantumThreatPanel = dynamic(() => import("@/components/quantum-threat-panel"), { ssr: false });
const AnomalyPanel = dynamic(() => import("@/components/anomaly-panel"), { ssr: false });
const RLPlanViewer = dynamic(() => import("@/components/rl-plan-viewer"), { ssr: false });

/** Placeholder matching the panel chrome, so the frame does not jump on load.
 *  Built from the shared `Skeleton` primitive rather than a hand-rolled pulse. */
function PanelSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="mt-3 space-y-3" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} className="h-4 w-full" />
      ))}
    </div>
  );
}

/** Numbered instrument section label paired with the shared `SectionHeading`. */
function InstrumentHeader({
  index,
  title,
  meta,
  className = "mt-12",
}: {
  index: string;
  title: string;
  meta?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-2 ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-qtrust-800">
          {index}
        </span>
        <span className="h-px w-4 bg-border" aria-hidden="true" />
        <SectionHeading className="mt-0">{title}</SectionHeading>
      </div>
      {meta ? (
        <span className="font-mono text-label uppercase tracking-[0.14em] text-muted-foreground">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

/** Cryptographic instrument KPI telemetry card.
 *  `variant="obsidian"` anchors the primary metric (Verified migrations) on a
 *  dark instrument surface where `text-quantum-soft` and `text-night-ink-soft`
 *  remain strictly scoped. */
function Stat({
  index,
  label,
  value,
  sub,
  variant = "light",
}: {
  index: string;
  label: string;
  value: string;
  sub?: string;
  variant?: "light" | "obsidian";
}) {
  const isObsidian = variant === "obsidian";

  return (
    <Panel
      className={`card-lift relative overflow-hidden ${
        isObsidian
          ? "border-night-edge bg-night text-night-ink shadow-sm"
          : "border-border bg-canvas-raised text-foreground"
      }`}
    >
      {/* Top specular hairline */}
      <span
        className={`pointer-events-none block h-px w-full ${
          isObsidian ? "bg-quantum/60" : "bg-qtrust-800/35"
        }`}
        aria-hidden="true"
      />
      <PanelBody className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p
            className={`font-mono text-label font-semibold uppercase tracking-[0.2em] ${
              isObsidian ? "text-quantum-soft" : "text-muted-foreground"
            }`}
          >
            {index} / {label}
          </p>
          {isObsidian ? (
            <span className="inline-flex items-center rounded-full border border-night-edge bg-night-raised px-2 py-0.5 font-mono text-label uppercase tracking-[0.12em] text-quantum-soft">
              Verified
            </span>
          ) : null}
        </div>
        <p
          className={`mt-3 font-display text-3xl font-semibold tabular-nums tracking-[-0.04em] ${
            isObsidian ? "text-night-ink" : "text-foreground"
          }`}
        >
          {value}
        </p>
        {sub ? (
          <p
            className={`mt-1.5 text-micro ${
              isObsidian ? "text-night-ink-soft" : "text-muted-foreground"
            }`}
          >
            {sub}
          </p>
        ) : null}
      </PanelBody>
    </Panel>
  );
}

function AuditStatus({ code, exists }: { code: number | null; exists: boolean }) {
  if (!exists) {
    return (
      <StatusPill tone="neutral" icon={<ClockIcon className="h-3.5 w-3.5" />}>
        No audit yet
      </StatusPill>
    );
  }
  if (code === 1) {
    return (
      <StatusPill tone="success" icon={<ShieldCheckIcon className="h-3.5 w-3.5" />}>
        Passed
      </StatusPill>
    );
  }
  return (
    <StatusPill tone="danger" icon={<XCircleIcon className="h-3.5 w-3.5" />}>
      Failed
    </StatusPill>
  );
}

/** Architectural observatory card used for the wallet/role gates. */
function CenteredNote({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-lg px-5 py-20 sm:px-8 sm:py-24">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-canvas-raised p-8 text-center shadow-sm">
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-qtrust-800"
          aria-hidden="true"
        />
        <p className="font-mono text-label font-semibold uppercase tracking-[0.22em] text-qtrust-800">
          ORG.PORTAL // BASE-84532
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}

function DashboardInner() {
  const { address, isConnecting, isReconnecting } = useAccount();
  const org = address ?? null;
  const loading = isConnecting || isReconnecting;
  const { isOrg, isLoading: roleLoading } = useUserRole();

  const orgQuery = useQuery({
    queryKey: ["org", org],
    queryFn: async () => {
      const [migrations, assets] = await Promise.all([
        fetchOrgMigrations(org!),
        fetchOrgAssets(org!),
      ]);
      return { migrations, assets };
    },
    enabled: Boolean(org),
    staleTime: 30_000,
  });

  if (loading || roleLoading) {
    return <GateLoading />;
  }

  if (!org) {
    return (
      <CenteredNote title="Org dashboard">
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Connect a wallet to view your migration progress and audit status.
        </p>
        <div className="mt-6 flex justify-center [&>div]:w-auto">
          <ConnectButton />
        </div>
      </CenteredNote>
    );
  }

  // Role-aware routing: show onboarding for new orgs, dashboard for existing ones
  if (!isOrg) {
    return (
      <CenteredNote title="Welcome to Q-Trust">
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Your wallet is connected, but you haven&rsquo;t registered any assets yet.
        </p>
        <div className="mt-6 space-y-3">
          <Link
            href="/scanner"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-qtrust-800 px-5 py-2.5 text-sm font-semibold text-white transition motion-reduce:transition-none hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2"
          >
            Run your first scan
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="text-micro text-muted-foreground">
            Or visit the{" "}
            <Link
              href="/vendors"
              className="font-medium text-qtrust-800 underline decoration-qtrust-800/35 underline-offset-4 transition motion-reduce:transition-none hover:decoration-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
            >
              vendor portal
            </Link>{" "}
            if you&rsquo;re a vendor.
          </p>
        </div>
        <div className="mt-6 flex justify-center">
          <ConnectButton accountStatus="address" chainStatus="icon" showBalance={false} />
        </div>
      </CenteredNote>
    );
  }

  const p = orgQuery.data?.migrations?.progress;
  const latest = orgQuery.data?.migrations?.latest_audit;
  const assets = orgQuery.data?.assets ?? [];

  const auditBadgeTone = !latest?.exists
    ? "neutral"
    : latest.result_code === 1
      ? "success"
      : "warning";

  const auditBadgeLabel = !latest?.exists
    ? "Audit pending"
    : latest.result_code === 1
      ? "Audit passed"
      : "Audit failed";

  return (
    <>
      <PageHero
        tone="canvas"
        compact
        eyebrow="ORG.CONSOLE // MIGRATION TELEMETRY"
        title="Org dashboard"
        subtitle={<span className="break-all font-mono text-xs">{org}</span>}
        badges={[
          { label: `${assets.length} registered assets`, tone: "teal" },
          { label: auditBadgeLabel, tone: auditBadgeTone },
          { label: "Base Sepolia / 84532", tone: "neutral" },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            {/* Persistent wallet control: without it a connected visitor has no
                way to see the active account, switch wallets, or disconnect. */}
            <ConnectButton accountStatus="address" chainStatus="icon" showBalance={false} />
            <AuditStatus code={latest?.result_code ?? null} exists={latest?.exists ?? false} />
          </div>
        }
      />

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            index="01"
            label="TOTAL"
            value={String(p?.total_migrations ?? 0)}
            sub="Total migrations tracked"
          />
          <Stat
            index="02"
            label="VERIFIED"
            value={String(p?.verified_migrations ?? 0)}
            sub="On-chain verified attestations"
            variant="obsidian"
          />
          <Stat
            index="03"
            label="PENDING"
            value={String(p?.unverified_migrations ?? 0)}
            sub="Awaiting verification proof"
          />
        </div>

        {latest?.exists ? (
          <p className="mt-4 font-mono text-micro text-muted-foreground">
            Latest audit:{" "}
            <span className="font-semibold text-foreground">{latest.result}</span> (code{" "}
            {latest.result_code}) at {new Date(latest.timestamp * 1000).toLocaleString()}
          </p>
        ) : null}

        <InstrumentHeader
          index="01"
          title="Operator access"
          className="mt-10"
        />
        <div className="mt-3">
          <OperatorAccessPanel />
        </div>

        <InstrumentHeader
          index="02"
          title="Migration plan"
        />
        <div className="mt-3">
          <PlanningPanel />
        </div>

        <InstrumentHeader
          index="03"
          title={`Registered assets (${assets.length})`}
          meta={assets.length > 0 ? "Click Verify for proof" : "CBOM inventory"}
        />
        <Panel className="mt-3 overflow-hidden">
          {assets.length === 0 ? (
            <EmptyState
              title="No assets registered yet"
              description={
                <>
                  Register a cryptographic inventory with{" "}
                  <code className="rounded bg-neutral-surface px-1 py-0.5 font-mono text-micro text-foreground">
                    crypto-inspector register-cbom
                  </code>
                  , or run a scan to produce one.
                </>
              }
              action={
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-micro font-semibold text-foreground transition motion-reduce:transition-none hover:border-qtrust-500 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
                >
                  Run a scan
                  <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-border">
              {assets.map((a) => (
                <li
                  key={a.asset_id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 transition-colors motion-reduce:transition-none hover:bg-canvas/70"
                >
                  <div className="min-w-0">
                    <div className="truncate font-mono text-micro font-medium text-foreground">
                      {a.asset_id}
                    </div>
                    <div className="mt-1 truncate text-micro text-muted-foreground">
                      {a.metadata_uri}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusPill tone={a.active ? "success" : "neutral"}>
                      {a.active ? "active" : "inactive"}
                    </StatusPill>
                    <Link
                      href={`/v/${a.asset_id}`}
                      className="text-micro font-semibold text-qtrust-800 transition motion-reduce:transition-none hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
                    >
                      Verify
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {assets.length > 0 ? (
          <>
            <SectionHeading className="mt-12">Sample verification flow</SectionHeading>
            <p className="mt-2 text-micro text-muted-foreground">
              Reads the on-chain record directly — no wallet, no account.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {assets.slice(0, 3).map((a) => (
                <VerifyButton key={a.asset_id} assetId={a.asset_id} />
              ))}
            </div>
          </>
        ) : null}

        <InstrumentHeader
          index="04"
          title="GPU-accelerated analysis"
          meta="Optional telemetry"
        />
        <p className="mt-2 max-w-3xl text-micro leading-6 text-muted-foreground">
          Side-channel verification of PQC binaries, Shor-based quantum threat estimates, VAE
          anomaly scoring and the RL migration planner. Requires{" "}
          <code className="rounded bg-neutral-surface px-1 py-0.5 font-mono text-foreground">
            QTRUST_GPU_ENABLED=true
          </code>{" "}
          on the API.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <SideChannelPanel />
          <QuantumThreatPanel />
          <AnomalyPanel />
          <RLPlanViewer />
        </div>
      </div>
    </>
  );
}

function VerifyButton({ assetId }: { assetId: string }) {
  // `enabled: false` keeps this on-demand, but the result has to go back through
  // the query cache — previously the click refetched and discarded the response,
  // so the label was stuck on "Verify on-chain" and the control did nothing.
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["verify", assetId],
    queryFn: () => fetchAssetVerification(assetId),
    enabled: false,
    retry: false,
  });

  const label = isFetching
    ? "Verifying…"
    : isError
      ? "Verification failed — retry"
      : data
        ? data.active
          ? "Verified ✓ active"
          : "Verified ✗ inactive"
        : "Verify on-chain";

  return (
    <button
      type="button"
      onClick={() => void refetch()}
      disabled={isFetching}
      aria-busy={isFetching}
      className={`rounded-lg border px-4 py-2 text-micro font-medium shadow-sm transition motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 ${
        isError
          ? "border-danger-border bg-danger-surface text-danger"
          : "border-border bg-card text-foreground hover:border-qtrust-500 hover:text-qtrust-800"
      }`}
    >
      {label}
    </button>
  );
}

export default function DashboardPage() {
  const mounted = useMounted();
  const { address, isConnecting, isReconnecting } = useAccount();
  const { isLoading: roleLoading } = useUserRole();
  const gatePending = !mounted || isConnecting || isReconnecting || roleLoading;
  const gateTimedOut = useGateTimeout(gatePending, 2500);

  if (gatePending && !gateTimedOut) {
    return (
      <main className="flex-1 bg-canvas text-foreground">
        <GateLoading />
      </main>
    );
  }

  // P1 fix: gate only on wallet connection. Gating on role === "none" blocked
  // every connected-but-new wallet at the WalletGate ("connect a wallet")
  // even though the wallet WAS connected — making DashboardInner's onboarding
  // ("run your first scan" / vendor link) unreachable. Role remains a UI hint
  // inside DashboardInner, matching the /vendors pattern.
  if (!address) {
    return (
      <main className="flex-1 bg-canvas text-foreground">
        <WalletGate description="Connect a wallet to view your organization's migration progress, audit status, and registered assets." />
      </main>
    );
  }

  return (
    <main className="flex-1 bg-canvas text-foreground">
      <DashboardInner />
    </main>
  );
}

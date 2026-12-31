import type { Metadata } from "next";
import Link from "next/link";
import { EnterpriseDashboard } from "@/components/enterprise-dashboard.client";
import { ArrowRightIcon } from "@/app/icons";

export const metadata: Metadata = {
  title: "Enterprise PQC Command Center",
  description:
    "Multi-tenant post-quantum cybersecurity SaaS workspace: project management, readiness scorecards, AI migration assistance, tamper-evident audit trails, and subscription management.",
};

export default function EnterprisePage() {
  return (
    <main className="flex-1 bg-night text-night-ink">
      <div className="border-b border-night-edge bg-night">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft">
              <span
                className="h-1.5 w-1.5 rounded-full bg-quantum-soft"
                aria-hidden="true"
              />
              ENTERPRISE.CMD // MULTI-TENANT PQC WORKSPACE
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-night-edge bg-night-raised px-2.5 py-0.5 font-mono text-label font-medium uppercase tracking-[0.14em] text-night-ink">
                Tenant-isolated
              </span>
              <span className="rounded-full border border-night-edge bg-night-raised px-2.5 py-0.5 font-mono text-label font-medium uppercase tracking-[0.14em] text-night-ink-soft">
                Tamper-evident audit
              </span>
              <span className="rounded-full border border-night-edge bg-night-success-surface px-2.5 py-0.5 font-mono text-label font-medium uppercase tracking-[0.14em] text-night-success">
                AI-assisted migration
              </span>
            </div>
          </div>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 font-mono text-label font-semibold uppercase tracking-[0.16em] text-quantum-soft transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none"
          >
            Public Verifier
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <EnterpriseDashboard />
    </main>
  );
}

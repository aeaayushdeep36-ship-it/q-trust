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
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-sm font-semibold text-night-ink">
              Enterprise PQC Workspace
            </span>
            <span className="text-xs text-night-ink-soft">
              Tenant-isolated · Tamper-evident audit
            </span>
          </div>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-quantum-soft transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none"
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

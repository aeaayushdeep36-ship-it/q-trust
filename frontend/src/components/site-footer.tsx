/**
 * Site footer — rendered by the root layout, so it appears on every route.
 *
 * Kept deliberately narrow: brand + tagline, three short link columns, and a
 * status/meta bar. A footer that mirrors the whole sitemap is noise; the
 * columns here are the destinations a visitor actually needs from the bottom
 * of a page (the product surfaces, the docs, and the independent-verification
 * paths that make the trust claim checkable).
 */
import Link from "next/link";
import { API_DOCS_URL } from "@/lib/api";
import { CHAIN } from "@/lib/config";
import { CurrentYear } from "@/components/ui/current-year";
import { QTrustLogoMark } from "@/components/ui/brand-mark";
import { ArrowTopRightOnSquareIcon, ShieldCheckIcon } from "@/app/icons";

const explorerUrl =
  CHAIN.blockExplorers?.default?.url ?? "https://sepolia.basescan.org";
const docsBase = API_DOCS_URL.replace(/\/$/, "");

const columns = [
  {
    label: "Product",
    links: [
      { label: "Enterprise", href: "/enterprise" },
      { label: "Scanner", href: "/scanner" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Vendor portal", href: "/vendors" },
      { label: "Quantum Passport", href: "/passport" },
      { label: "PQC Lab", href: "/pqc-lab" },
      { label: "Verify", href: "/v" },
      { label: "Trust ledger", href: "/ledger" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Evaluation integrity", href: "/research" },
      { label: "Watch demo", href: "/demo" },
      { label: "For developers", href: "/developers" },
      { label: "API reference", href: `${docsBase}/docs`, external: true },
      { label: "Documentation", href: "https://aeaayushdeep36-ship-it.github.io/q-trust/", external: true },
      { label: "GitHub", href: "https://github.com/aeaayushdeep36-ship-it/q-trust", external: true },
      { label: "Block explorer", href: explorerUrl, external: true },
    ],
  },
  {
    label: "Protocol",
    links: [
      { label: "Why Q-Trust", href: "/#why" },
      { label: "Why now (the threat)", href: "/why-now" },
      { label: "Q-Trust vs. alternatives", href: "/compare" },
      { label: "The operating loop", href: "/#workflow" },
      { label: "Certification", href: "/certify" },
      { label: "Evidence", href: "/evidence" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-night text-night-ink-soft">
      {/* Top 1px specular cyan hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-quantum/50 to-transparent"
      />

      {/* Top Hairline Network Status Strip */}
      <div className="border-b border-white/10 bg-night-raised/60">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 font-mono text-micro uppercase tracking-[0.14em] sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2 text-quantum-soft">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-quantum-soft"
              />
              {CHAIN.name.toUpperCase()} · CHAIN ID {CHAIN.id}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="text-night-ink-soft">FIPS 203 · 204 · 205</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-night-ink-soft">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-qtrust-300" aria-hidden="true" />
            HASH-ONLY ATTESTATION
          </span>
        </div>
      </div>

      {/* Decorative 3% architectural QT watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-6 font-display text-[11rem] font-semibold leading-none tracking-tighter text-night-ink/[0.03]"
      >
        QT
      </div>

      <div className="relative mx-auto max-w-[88rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))] lg:gap-10">
          <div className="max-w-sm">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
            >
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-quantum/30 bg-quantum/10 transition motion-reduce:transition-none group-hover:border-quantum/60 group-hover:bg-quantum/20"
                aria-hidden="true"
              >
                <QTrustLogoMark className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-night-ink">Q-Trust</span>
            </Link>
            <p className="mt-5 text-xs leading-6">
              Post-quantum migration assurance on {CHAIN.name}. Scan the estate,
              rank the exposure, and anchor evidence so the record can be
              checked by anyone — without a wallet or an account.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px]">
              {/* Emerald is the "verified/live" semantic; qtrust-300 (#5eead4,
                  teal-green family) carries the same cue on the brand token
                  scale without a raw palette utility. */}
              <ShieldCheckIcon className="h-3.5 w-3.5 text-qtrust-300" aria-hidden="true" />
              Hash-only on-chain · evidence stays private
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.label} aria-label={column.label} className="text-xs">
              <h2 className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-night-ink-soft">
                {column.label}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                      >
                        {link.label}
                        <ArrowTopRightOnSquareIcon className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-micro sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> Q-Trust contributors · MIT licensed
          </p>
          <p className="font-mono uppercase tracking-[0.16em] text-night-ink-soft">
            {CHAIN.name} · chain id {CHAIN.id}
          </p>
        </div>
      </div>
    </footer>
  );
}

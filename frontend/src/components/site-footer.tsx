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
import { QTrustLogoMark, QTrustWordmark } from "@/components/ui/brand-mark";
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
    <footer className="relative overflow-hidden border-t border-night-edge bg-night text-night-ink-soft">
      {/* Network status strip */}
      <div className="border-b border-night-edge bg-night-raised/60">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 text-xs sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2 font-mono tabular-nums text-quantum-soft">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-quantum-soft"
              />
              {CHAIN.name} · Chain ID {CHAIN.id}
            </span>
            <span className="hidden h-3 w-px bg-night-edge-strong sm:inline-block" aria-hidden="true" />
            <span className="font-mono text-night-ink-soft">FIPS 203 · 204 · 205</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-night-ink-soft">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-qtrust-300" aria-hidden="true" />
            Hash-only attestation
          </span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[88rem] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))] lg:gap-10">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
            >
              <QTrustLogoMark className="h-6 w-6 shrink-0" aria-hidden="true" />
              <QTrustWordmark size="sm" />
            </Link>
            <p className="mt-4 text-xs leading-6">
              Post-quantum migration assurance on {CHAIN.name}. Scan the estate,
              rank the exposure, and anchor evidence so the record can be
              checked by anyone without a wallet or an account.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-night-ink-soft">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-qtrust-300" aria-hidden="true" />
              Hash-only on-chain; evidence stays private
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.label} aria-label={column.label} className="text-xs">
              <h2 className="text-xs font-semibold text-night-ink">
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
                        className="group inline-flex items-center gap-1 transition-colors duration-[var(--dur-micro)] hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                      >
                        {link.label}
                        <ArrowTopRightOnSquareIcon className="h-3 w-3 transition-transform duration-[var(--dur-micro)] ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" aria-hidden="true" />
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

        <div className="mt-12 flex flex-col gap-4 border-t border-night-edge pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> Q-Trust contributors · MIT licensed
          </p>
          <p className="font-mono tabular-nums text-night-ink-soft">
            {CHAIN.name} · chain id {CHAIN.id}
          </p>
        </div>
      </div>
    </footer>
  );
}

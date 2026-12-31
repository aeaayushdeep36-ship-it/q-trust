import type { Metadata } from "next";
import Link from "next/link";
import { ScrollProgress } from "@/components/scroll-effects.client";
import { PageHero } from "@/components/ui/page-hero";
import { SuiteSubnav } from "@/components/ui/suite-subnav";
import { ScrollX } from "@/components/ui/scroll-x";
import {
  ArrowRightIcon,
  CheckIcon,
  PlusIcon,
  ShieldCheckIcon,
} from "@/app/icons";
import { PricingFitSelector } from "./pricing-interactive.client";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Q-Trust pricing: the scanner is free and MIT-licensed. Paid assurance — validity reports, annual validity-gated certification, and OEM licensing — is offered to design partners at published target prices.",
  alternates: { canonical: "/pricing" },
};

const SALES_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "security@qtrust.dev";
const mailto = (subject: string) =>
  `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;

type Tier = {
  number: string;
  name: string;
  audience: string;
  price: string;
  basis: string;
  detail: string;
  features: string[];
  cta: { label: string; href: string };
  secondary: { label: string; href: string };
  featured?: boolean;
  note: string;
};

const TIERS: Tier[] = [
  {
    number: "01",
    name: "Open",
    audience: "For engineers",
    price: "Free",
    basis: "Self-hosted · MIT",
    detail: "No account, no seat count, no time limit.",
    features: [
      "Scanner across source, manifests, binaries, endpoints, and config",
      "CycloneDX CBOM and SARIF export",
      "Community migration planner",
      "Public record verification with no wallet or account",
      "Offline certification-bundle verification",
    ],
    cta: { label: "Run the scanner", href: "/scanner" },
    secondary: { label: "Read the quickstart", href: "/developers" },
    note: "Runs on your machine. The trust path stays open.",
  },
  {
    number: "02",
    name: "Validity Report",
    audience: "For security leads",
    price: "$15k–40k",
    basis: "Per engagement · 1 estate",
    detail: "Fixed scope, agreed in writing before work starts.",
    features: [
      "Ceiling analysis: can your current readiness score discriminate at all?",
      "8-mode construct-validity checklist applied to your estate",
      "A labelling plan that reaches a target confidence with fewer expert labels",
      "Signed JSON findings plus a written report",
      "A readout with the people who have to defend the number",
    ],
    cta: {
      label: "Request a design-partner report",
      href: mailto("Q-Trust design partnership - validity report"),
    },
    secondary: { label: "Read the method", href: "/research" },
    note: "Design partners: discounted, in exchange for feedback and blinded labels.",
  },
  {
    number: "03",
    name: "Certification",
    audience: "For regulated teams",
    price: "$60k–250k",
    basis: "Per year · scaled by estate size",
    detail: "Annual, renewable, and sized to the estate under assurance.",
    features: [
      "Validity-gated issuance that refuses rather than signing an unsupported claim",
      "Signed bundle: sha256 Merkle root and Ed25519 issuer signature",
      "On-chain anchor on Base with revocation anyone can check",
      "Offline auditor verification with no wallet, account, or Q-Trust server",
      "Annual renewal over a record that cannot be recreated elsewhere",
    ],
    cta: {
      label: "Discuss certification",
      href: mailto("Q-Trust design partnership - certification"),
    },
    secondary: { label: "Verify a sample bundle", href: "/certify" },
    featured: true,
    note: "Design partners only. No paying certification customer yet.",
  },
];

const COMPARISON_ROWS = [
  { capability: "Source, binary, TLS & config scanner", open: "Included", report: "Included", cert: "Included" },
  { capability: "Public /v & offline /certify verification", open: "Included", report: "Included", cert: "Included" },
  { capability: "Ceiling & 8-mode construct-validity audit", open: "—", report: "Included", cert: "Included" },
  { capability: "Validity-gated issuance (HTTP 409 fail-closed)", open: "—", report: "—", cert: "Included" },
  { capability: "Signed Merkle bundle + Base revocation anchor", open: "—", report: "Signed JSON", cert: "Annual renewal" },
] as const;

const FREE_INCLUDES = [
  {
    number: "01",
    title: "The scanner",
    copy: "Source, manifests, binaries, endpoints, and config. CycloneDX CBOM and SARIF out, for the tools you already run.",
  },
  {
    number: "02",
    title: "Any public record",
    copy: "Paste an asset ID at /v. It is checked against Base Sepolia and shown with its evidence. No wallet. No account.",
  },
  {
    number: "03",
    title: "Any signed bundle",
    copy: "Paste a certification bundle at /certify. Digest, Merkle root, issuer signature, and validity window, in your browser.",
  },
  {
    number: "04",
    title: "The open verifier",
    copy: "The same verification logic ships in the TypeScript SDK and the Python package, so records can be checked inside your own pipeline.",
  },
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Priced against a failed audit",
    copy: "A contractor losing award eligibility on a $50M vehicle is the reference loss, not the price of a software seat. The certificate is priced against what it prevents.",
  },
  {
    number: "02",
    title: "Cost of goods is expertise",
    copy: "In our October model, expert labelling is roughly 12% of the certificate price at the largest estate. Compute is negligible. The scheduler is the margin lever.",
  },
  {
    number: "03",
    title: "Renewal is the model",
    copy: "Certification is annual and the on-chain history is not portable. Switching means abandoning a record others have verified, so renewal matters more than the first sale.",
  },
];

const FAQ = [
  {
    q: "Why is there no per-seat price?",
    a: "Assurance is a property of an estate, not of a login. Charging per analyst would put the price where the value is not.",
  },
  {
    q: "Are these prices validated?",
    a: "No. They are published targets from our October 2026 model. No organisation pays for Q-Trust today. The first design partners are priced individually and at a discount, and this page will change when someone signs.",
  },
  {
    q: "What does a validity report actually tell me?",
    a: "Whether the readiness score you already have can tell a good migration order from a bad one, and if it cannot, how many expert labels it would take to make it able to. That is a ceiling analysis plus a labelling plan, delivered as signed JSON and a written report.",
  },
  {
    q: "What is validity-gated issuance?",
    a: "The API refuses with HTTP 409 rather than signing a claim its evidence cannot support. A certificate that can say no is worth more than one that can only say yes.",
  },
  {
    q: "Do we have to put evidence on chain?",
    a: "Only hashes and references. Evidence stays private or on IPFS. The record is checkable by anyone; the evidence is not disclosed to everyone.",
  },
  {
    q: "Can we start without a budget conversation?",
    a: "Yes. The scanner is MIT-licensed, record verification needs no account, and a bundle can be checked offline. Start there and get in touch when you need the assurance layer around it.",
  },
];

function TierCard({ tier }: { tier: Tier }) {
  const isFlagship = Boolean(tier.featured);
  return (
    <article
      className={`flex h-full flex-col rounded-xl border p-6 transition-colors duration-[var(--dur-micro)] ease-brand sm:p-8 ${
        isFlagship
          ? "border-quantum/40 bg-night text-night-ink hover:border-quantum/60"
          : "border-border bg-canvas-raised text-foreground hover:border-qtrust-600/40"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p
          className={`text-xs font-medium ${
            isFlagship ? "text-quantum-soft" : "text-qtrust-800"
          }`}
        >
          {tier.audience}
        </p>
        {isFlagship ? (
          <span className="rounded-md border border-quantum/35 bg-night-raised px-2 py-0.5 text-label font-medium text-quantum-soft">
            Flagship
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
        {tier.name}
      </h3>

      <div className="mt-6">
        <div className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
          {tier.price}
        </div>
        <div
          className={`mt-2.5 text-xs font-medium ${
            isFlagship ? "text-night-ink-soft" : "text-muted-foreground"
          }`}
        >
          {tier.basis}
        </div>
        <p
          className={`mt-3 text-sm leading-6 ${
            isFlagship ? "text-night-ink-soft" : "text-muted-foreground"
          }`}
        >
          {tier.detail}
        </p>
      </div>

      <ul
        className={`mt-8 space-y-3 border-t pt-7 text-sm leading-6 ${
          isFlagship
            ? "border-night-edge text-night-ink"
            : "border-border text-muted-foreground"
        }`}
      >
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <CheckIcon
              className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                isFlagship ? "text-quantum-soft" : "text-qtrust-800"
              }`}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-9">
        <Link
          href={tier.cta.href}
          className={`group inline-flex w-full items-center justify-between gap-3 rounded-full px-5 py-3 text-sm font-semibold transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isFlagship
              ? "bg-quantum-soft text-night hover:bg-quantum focus-visible:ring-quantum-soft focus-visible:ring-offset-night"
              : "bg-qtrust-800 text-white hover:bg-qtrust-900 focus-visible:ring-qtrust-800 focus-visible:ring-offset-canvas-raised"
          }`}
        >
          {tier.cta.label}
          <ArrowRightIcon
            className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            aria-hidden="true"
          />
        </Link>
        <Link
          href={tier.secondary.href}
          className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 ${
            isFlagship
              ? "text-night-ink-soft decoration-night-edge hover:text-quantum-soft hover:decoration-quantum-soft focus-visible:ring-quantum-soft"
              : "text-qtrust-800 decoration-qtrust-800/35 hover:text-qtrust-900 hover:decoration-qtrust-800 focus-visible:ring-qtrust-800"
          }`}
        >
          {tier.secondary.label}
        </Link>
        <p
          className={`mt-5 text-micro leading-5 ${
            isFlagship ? "text-night-ink-soft" : "text-muted-foreground"
          }`}
        >
          {tier.note}
        </p>
      </div>
    </article>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-canvas text-foreground">
      <ScrollProgress />
      <main>
        <PageHero
          tone="night"
          surface="dots"
          title="Buy the proof, not another dashboard."
          subtitle="Discovery is commoditising. The layer above it is not: an independent analysis of whether a readiness score can discriminate at all, and a certificate a counterparty can verify without trusting you or us."
          badges={[
            { label: "Free tier: MIT", tone: "quantum" },
            { label: "Paid tiers: design partners", tone: "neutral" },
          ]}
          aside={
            <div className="rounded-xl border border-night-edge-strong bg-night-raised p-5 text-night-ink">
              <div className="border-b border-night-edge pb-2.5 text-xs font-semibold text-night-ink">
                October 2026 pricing model
              </div>
              <p className="mt-3 text-xs leading-6 text-night-ink-soft">
                <strong className="font-semibold text-night-ink">
                  No organisation pays for Q-Trust yet.
                </strong>{" "}
                The figures below are published targets from our October 2026 model,
                not validated market prices. We would rather label a target honestly
                than dress it up as traction. Design partners receive a discount in
                exchange for feedback and blinded labels, the corpus that makes the
                ceiling analysis credible for their sector.
              </p>
              <Link
                href="#faq"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-quantum-soft underline decoration-quantum-soft/40 underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-night-ink hover:decoration-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Read the terms
                <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          }
        />

        <SuiteSubnav current="/pricing" />

        <section
          aria-labelledby="tiers-heading"
          className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2
              id="tiers-heading"
              className="max-w-xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl"
            >
              3 ways to buy assurance.
            </h2>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Prices in USD. Scope is agreed in writing before work starts. The
              free tier is not a trial; it is the product, permanently.
            </p>
          </div>

          <PricingFitSelector />

          <div className="grid gap-5 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <TierCard key={tier.name} tier={tier} />
            ))}
          </div>

          {/* Hairline Tier Comparison Matrix */}
          <ScrollX
            label="Tier capability comparison matrix"
            className="mt-10 rounded-xl border border-border bg-canvas-raised"
          >
            <table className="w-full min-w-[40rem] text-left text-xs">
              <caption className="sr-only">Comparison of capabilities across Open, Validity Report, and Certification tiers</caption>
              <thead>
                <tr className="border-b border-border bg-canvas text-label uppercase tracking-[0.14em] text-muted-foreground">
                  <th scope="col" className="px-5 py-3 font-semibold">Capability</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Open (Free)</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Validity Report</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-qtrust-700">Certification</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability} className="border-b border-border last:border-0">
                    <th scope="row" className="px-5 py-3 font-medium text-foreground">
                      {row.capability}
                    </th>
                    <td className="px-5 py-3 font-mono text-muted-foreground">{row.open}</td>
                    <td className="px-5 py-3 font-mono text-muted-foreground">{row.report}</td>
                    <td className="px-5 py-3 font-mono font-semibold text-foreground">{row.cert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollX>
        </section>

        <section
          aria-labelledby="oem-heading"
          className="mx-auto max-w-[88rem] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24"
        >
          <div className="grid gap-8 rounded-xl border border-qtrust-300/60 bg-qtrust-50 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.55fr)] lg:items-center lg:gap-16 lg:p-10">
            <div>
              <h2
                id="oem-heading"
                className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-4xl"
              >
                Selling readiness? Licence the validity layer.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                Scanner and readiness vendors can embed the validity gate and the
                tie-aware labelling scheduler instead of rebuilding the research.
                On designed estates of 100+ assets, the scheduler reaches a target
                confidence with 24–42% fewer expert labels, a measured result
                rather than a projection.
              </p>
            </div>
            <div className="lg:border-l lg:border-qtrust-300/60 lg:pl-10">
              <div className="font-display text-3xl font-semibold tracking-[-0.04em] tabular-nums text-foreground">
                from $250k
              </div>
              <div className="mt-2 text-xs font-medium text-qtrust-800">
                Per year · plus per-certificate royalty
              </div>
              <a
                href={mailto("Q-Trust - OEM licence discussion")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-qtrust-800 px-5 py-3 text-sm font-semibold text-white transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100 hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-qtrust-50"
              >
                Discuss a licence <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-4 text-micro leading-5 text-muted-foreground">
                Exploratory. No OEM agreement is signed.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="free-heading" className="seam-canvas-to-night bg-night text-night-ink">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.55fr)] lg:items-end lg:gap-20">
              <h2
                id="free-heading"
                className="max-w-3xl font-display text-4xl font-semibold leading-[0.96] tracking-[-0.05em] sm:text-5xl"
              >
                We do not charge for the trust path.
              </h2>
              <p className="max-w-md text-sm leading-7 text-night-ink-soft">
                Verification is free on purpose. A record only one party can check
                is a press release, not a record. The paid layer is analysis
                and an engagement, never access to the check itself.
              </p>
            </div>

            <div
              className="mt-14 grid border-t border-night-edge sm:grid-cols-2 lg:grid-cols-4"
            >
              {FREE_INCLUDES.map((item, index) => (
                <div
                  key={item.number}
                  className={`flex h-full flex-col border-b border-night-edge py-7 sm:px-6 lg:border-b-0 lg:py-8 ${
                    index > 0 ? "lg:border-l lg:border-night-edge" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <ShieldCheckIcon className="h-4 w-4 text-quantum-soft" aria-hidden="true" />
                    <span className="font-mono text-label tabular-nums text-night-ink-soft">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-night-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-night-ink-soft">{item.copy}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold">
              <Link
                href="/v"
                className="inline-flex items-center gap-1 text-quantum-soft underline underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Verify a record <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/certify"
                className="inline-flex items-center gap-1 text-quantum-soft underline underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Verify a bundle <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/scanner"
                className="inline-flex items-center gap-1 text-night-ink-soft underline decoration-night-edge underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Run the scanner <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/developers"
                className="inline-flex items-center gap-1 text-night-ink-soft underline decoration-night-edge underline-offset-4 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Build with the verifier <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="principles-heading"
          className="seam-night-to-canvas mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-5 border-t border-border pt-6 lg:flex-row lg:items-end">
            <h2
              id="principles-heading"
              className="max-w-2xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl"
            >
              3 decisions behind the numbers.
            </h2>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              If a number on this page is wrong, the reasoning behind it should
              still be legible. These are the 3 choices that set it.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.number}
                className="flex h-full flex-col justify-between rounded-xl border border-border bg-canvas-raised p-6"
              >
                <div>
                  <span className="font-mono text-label tabular-nums text-qtrust-700">
                    {principle.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {principle.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="border-t border-border bg-canvas-raised">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-20">
              <div>
                <div className="lg:sticky lg:top-28">
                  <h2
                    id="faq-heading"
                    className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl"
                  >
                    The terms, plainly.
                  </h2>
                  <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
                    Anything not answered here is worth asking directly. We would
                    rather have the awkward conversation before a contract than
                    after one.
                  </p>
                  <a
                    href={mailto("Q-Trust - pricing question")}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-qtrust-800 underline decoration-qtrust-800/35 underline-offset-8 transition duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none hover:text-qtrust-900 hover:decoration-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
                  >
                    Email a question <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="border-t border-border">
                {FAQ.map((item) => (
                  <details key={item.q} className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-foreground transition-colors duration-[var(--dur-micro)] hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 [&::-webkit-details-marker]:hidden">
                      <span className="text-base font-semibold tracking-[-0.02em] sm:text-lg">
                        {item.q}
                      </span>
                      <PlusIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-qtrust-800 transition-transform duration-[var(--dur-micro)] ease-brand group-open:rotate-45 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="panel-in max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="closing-heading"
          className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="rounded-xl border border-night-edge-strong bg-night px-6 py-12 text-night-ink sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <h2
                  id="closing-heading"
                  className="max-w-4xl font-display text-[clamp(2.2rem,4.5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-night-ink"
                >
                  Run the free scan. Buy the proof when you need it.
                </h2>
                <p className="mt-6 max-w-xl text-sm leading-7 text-night-ink-soft">
                  If you only need to know what you run, the open tier is enough. If
                  someone outside your organisation has to believe the result, that
                  is the part we do.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:pb-2">
                <Link
                  href="/scanner"
                  className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none motion-reduce:active:scale-100"
                >
                  Run the scanner
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={mailto("Q-Trust design partnership")}
                  className="inline-flex items-center gap-2 rounded-full border border-night-edge-strong px-6 py-3.5 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] hover:border-night-ink-soft hover:bg-night-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none motion-reduce:active:scale-100"
                >
                  Talk about a design partnership
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

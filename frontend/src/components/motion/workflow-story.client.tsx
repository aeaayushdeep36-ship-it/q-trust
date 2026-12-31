"use client";

/**
 * The "operating loop" workflow story — 2-column sticky editorial spine +
 * elevated obsidian Dossier Cards.
 *
 * Contract (`workflow-story.test.tsx`):
 * - `<div ref={railRef} aria-hidden="true">` MUST be the first `div[aria-hidden='true']`
 *   in the section and MUST NOT receive an inline `style` under reduced motion.
 */
import { useEffect, useRef } from "react";
import { BeakerIcon, CpuChipIcon, ShieldCheckIcon } from "@/app/icons";
import { Reveal } from "@/components/scroll-effects.client";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

type Gsap = Awaited<ReturnType<typeof loadGsap>>["gsap"];
type KillableTrigger = { kill: () => void };

const steps = [
  {
    number: "01",
    label: "Scan",
    title: "See what you actually run.",
    copy: "Collect a cryptographic inventory from code, dependencies, endpoints, binaries, and configs. Export CycloneDX or SARIF for the tools you already use.",
    meta: "12+ source languages / 10+ manifest formats",
    icon: BeakerIcon,
  },
  {
    number: "02",
    label: "Plan",
    title: "Turn exposure into a sequence.",
    copy: "Score the estate against migration policy, compliance frameworks, and business context. Get an ordered plan instead of another undifferentiated list.",
    meta: "NIST / CNSA / GNN-ranked",
    icon: CpuChipIcon,
  },
  {
    number: "03",
    label: "Attest",
    title: "Make progress portable.",
    copy: "Anchor evidence hashes, migration steps, and vendor claims to Base. Anyone with the asset ID can independently verify the record.",
    meta: "EIP-712 / UUPS / hash-only",
    icon: ShieldCheckIcon,
  },
];

export function WorkflowStory() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const stepsWrapRef = useRef<HTMLDivElement | null>(null);
  const articleRefs = useRef<Array<HTMLElement | null>>([]);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let mm: ReturnType<Gsap["matchMedia"]> | null = null;

    void (async () => {
      try {
        const { gsap } = await loadGsap();
        if (cancelled) return;
        mm = gsap.matchMedia();
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const triggers: KillableTrigger[] = [];

          const rail = railRef.current;
          const wrap = stepsWrapRef.current;
          if (rail && wrap) {
            const tween = gsap.fromTo(
              rail,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                transformOrigin: "top",
                scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 55%", scrub: 0.4 },
              },
            );
            if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
          }

          articleRefs.current.forEach((article, index) => {
            const node = nodeRefs.current[index];
            if (!article || !node) return;
            const tween = gsap.to(node, {
              backgroundColor: "#67e8f9",
              color: "#020617",
              borderColor: "rgba(103,232,249,0.9)",
              duration: 0.35,
              scrollTrigger: { trigger: article, start: "top 62%", toggleActions: "play none none reverse" },
            });
            if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
          });

          return () => {
            triggers.forEach((trigger) => trigger.kill());
          };
        });
      } catch {
        // Static token-styled layout is the no-JS / fallback state.
      }
    })();

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section id="workflow" className="border-t border-night-edge bg-night text-night-ink" aria-labelledby="workflow-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16">
          {/* Left Sticky Editorial Spine */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-quantum-soft">
                The operating loop
              </p>
              <h2 id="workflow-heading" className="mt-6 text-4xl font-semibold leading-[0.94] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Less theatre.<br />
                <span className="text-night-ink-soft">More traceability.</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-night-ink-soft">
                Three deterministic stages connect source-level discovery to independently verifiable on-chain proof.
              </p>
            </Reveal>

            <ol className="mt-10 hidden space-y-4 border-l border-white/15 pl-5 lg:block" aria-hidden="true">
              {[
                { numeral: "I", stage: "Discovery" },
                { numeral: "II", stage: "Sequencing" },
                { numeral: "III", stage: "Anchoring" },
              ].map((item) => (
                <li key={item.numeral} className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-quantum-soft">{item.numeral}</span>
                  <span className="uppercase tracking-[0.18em] text-night-ink-soft">{item.stage}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Elevated Dossier Cards + Scrubbed Rail */}
          <div className="relative space-y-6 pl-0 lg:pl-12" ref={stepsWrapRef}>
            {/* Rail MUST be the first div[aria-hidden="true"] with zero inline style under reduced motion */}
            <div
              ref={railRef}
              className="absolute bottom-8 left-4 top-8 hidden w-px bg-gradient-to-b from-quantum-soft via-qtrust-400 to-qtrust-300 opacity-60 lg:block"
              aria-hidden="true"
            />
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 100}>
                <article
                  ref={(el) => {
                    articleRefs.current[index] = el;
                  }}
                  className="relative overflow-hidden rounded-2xl border border-night-edge bg-night-raised p-6 shadow-xl sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/55 to-transparent"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        ref={(el) => {
                          nodeRefs.current[index] = el;
                        }}
                        className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-quantum-soft/50 bg-night font-mono text-label font-bold text-quantum-soft"
                      >
                        {step.number}
                      </div>
                      <span className="font-mono text-label font-bold uppercase tracking-[0.22em] text-night-ink-soft">
                        {step.label}
                      </span>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-night-edge bg-night text-quantum-soft">
                      <step.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-night-ink sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-night-ink-soft">{step.copy}</p>

                  {/* Machine-readable bottom spec bar */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono">
                    <span className="text-label font-semibold uppercase tracking-[0.16em] text-night-ink-soft">
                      {step.meta}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-quantum-soft">
                      0{index + 1} / 03
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

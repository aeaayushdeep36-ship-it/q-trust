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
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="workflow-heading" className="text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl">
              Less theatre. More traceability.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-night-ink-soft">
              3 deterministic stages connect source-level discovery to independently verifiable on-chain proof.
            </p>
          </div>

          {/* Right Elevated Dossier Cards + Scrubbed Rail */}
          <div className="relative space-y-6 pl-0 lg:pl-12" ref={stepsWrapRef}>
            {/* Rail MUST be the first div[aria-hidden="true"] with zero inline style under reduced motion */}
            <div
              ref={railRef}
              className="absolute bottom-8 left-4 top-8 z-10 hidden w-px bg-gradient-to-b from-quantum-soft via-qtrust-400 to-qtrust-300 opacity-75 lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-8 left-4 top-8 hidden w-px bg-night-edge lg:block"
              aria-hidden="true"
            />
            {steps.map((step, index) => (
              <article
                key={step.number}
                ref={(el) => {
                  articleRefs.current[index] = el;
                }}
                className="rounded-xl border border-night-edge bg-night-raised p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      ref={(el) => {
                        nodeRefs.current[index] = el;
                      }}
                      className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-quantum-soft/50 bg-night font-mono text-xs font-semibold text-quantum-soft"
                    >
                      {index + 1}
                    </div>
                    <span className="text-xs font-semibold text-night-ink-soft">
                      {step.label}
                    </span>
                  </div>
                  <step.icon className="h-4 w-4 text-quantum-soft" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-night-ink sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-night-ink-soft">{step.copy}</p>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-night-ink-soft">
                  {step.meta}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

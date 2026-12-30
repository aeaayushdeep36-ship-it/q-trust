"use client";

import type { AssetInfo, AssetVerification } from "@/lib/api";
import { ScrollX } from "@/components/ui/scroll-x";

interface GraphCanvasProps {
  asset: AssetInfo;
  verification: AssetVerification;
}

type NodeTone = "neutral" | "qtrust" | "success" | "warning";

const NODE_STYLE: Record<NodeTone, string> = {
  neutral: "bg-neutral-surface border-neutral-border",
  qtrust: "bg-qtrust-50 border-qtrust-300/60",
  success: "bg-success-surface border-success-border",
  warning: "bg-warning-surface border-warning-border",
};

export default function ProvenanceGraphCanvas({ asset, verification }: GraphCanvasProps) {
  const nodes: Array<{ id: string; label: string; sub: string; tone: NodeTone }> = [
    { id: "code", label: "Source Code", sub: "scanned by cryptography-inspector", tone: "neutral" },
    { id: "scanner", label: "Scanner", sub: "cryptography-inspector v0.1", tone: "neutral" },
    { id: "cbom", label: "CBOM", sub: asset.cbom_hash.slice(0, 18) + "...", tone: "qtrust" },
    { id: "asset", label: "On-chain Asset", sub: asset.asset_id.slice(0, 18) + "...", tone: "success" },
    { id: "migration", label: "Migration", sub: "pending", tone: "warning" },
  ];

  return (
    <ScrollX label="Provenance graph" className="scrollbar-thin">
      <div className="flex min-w-max items-center gap-2 py-4">
        {nodes.map((node, i) => (
          <div key={node.id} className="flex items-center gap-2">
            <div
              className={`flex w-40 flex-col rounded-lg border-2 px-3 py-2 text-center ${NODE_STYLE[node.tone]}`}
            >
              <div className="text-xs font-semibold text-foreground">{node.label}</div>
              <div className="mt-1 font-mono text-[10px] tabular-nums text-muted-foreground">{node.sub}</div>
            </div>
            {i < nodes.length - 1 && (
              <svg className="h-4 w-6 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" focusable="false">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        Verified by {verification.org_did.slice(0, 8)}...{verification.org_did.slice(-6)} on{" "}
        {verification.chain_name}.
      </div>
    </ScrollX>
  );
}

import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";

import { SiteHeader } from "@/components/site-header.client";

const { navState } = vi.hoisted(() => ({
  navState: { pathname: "/dashboard" },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navState.pathname,
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
}));

const topDestinations = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Vendors", href: "/vendors" },
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
];

const sidebarDestinations = [
  { label: "Protocol", href: "/#workflow" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Vendors", href: "/vendors" },
  { label: "Scanner", href: "/scanner" },
  { label: "Verify", href: "/v" },
  { label: "Passport", href: "/passport" },
  { label: "PQC Lab", href: "/pqc-lab" },
  { label: "Ledger", href: "/ledger" },
  { label: "Certify", href: "/certify" },
  { label: "Evidence", href: "/evidence" },
  { label: "Research", href: "/research" },
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
];

describe("SiteHeader", () => {
  afterEach(() => {
    navState.pathname = "/dashboard";
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the brand and only the four primary destinations in the top bar", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: /Q-Trust/ })).toHaveAttribute("href", "/");

    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    const links = within(primaryNav).getAllByRole("link");
    expect(links).toHaveLength(topDestinations.length);

    for (const { label, href } of topDestinations) {
      expect(within(primaryNav).getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
  });

  it("opens the sidebar from the logo trigger with all ten destinations including API docs", () => {
    render(<SiteHeader />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const sheet = screen.getByRole("dialog", { name: "Navigation menu" });
    expect(sheet).toHaveAttribute("aria-label", "Navigation sidebar");

    const sidebarNav = within(sheet).getByRole("navigation", { name: "Sidebar" });
    for (const { label, href } of sidebarDestinations) {
      expect(within(sidebarNav).getByRole("link", { name: label })).toHaveAttribute("href", href);
    }

    const docs = within(sidebarNav).getByRole("link", { name: /API docs/ });
    expect(docs.getAttribute("href")).toContain("/docs");
    expect(docs).toHaveAttribute("target", "_blank");
    expect(docs).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("marks the current route in the sidebar and leaves section links alone", () => {
    navState.pathname = "/scanner";
    render(<SiteHeader />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const sidebarNav = screen.getByRole("navigation", { name: "Sidebar" });

    expect(within(sidebarNav).getByRole("link", { name: "Scanner" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(sidebarNav).getByRole("link", { name: "Protocol" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("matches nested routes as part of the section", () => {
    navState.pathname = "/v/0xabc";
    render(<SiteHeader />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const sidebarNav = screen.getByRole("navigation", { name: "Sidebar" });

    expect(within(sidebarNav).getByRole("link", { name: "Verify" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(sidebarNav).getByRole("link", { name: "Scanner" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("links the launch affordance to the dashboard", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: /Launch app/ })).toHaveAttribute(
      "href",
      "/dashboard",
    );
  });
});

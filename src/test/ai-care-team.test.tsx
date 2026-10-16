import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";
import { AiCareTeamPage } from "../pages/team/AiCareTeamPage";

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
});

describe("ai care team", () => {
  it("renders inside the portal shell with noindex metadata", () => {
    window.history.pushState({}, "", "/ai-team");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "AI Care Team" })).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  });

  it("disables hiring until a teammate is added, then confirms before hiring", async () => {
    const user = userEvent.setup();
    render(<AiCareTeamPage />);
    const hire = screen.getByRole("button", { name: /hire my team/i });
    expect(hire).toBeDisabled();

    await user.click(screen.getByRole("button", { name: /add ivy/i }));
    expect(screen.getByRole("button", { name: /remove ivy/i })).toHaveAttribute("aria-pressed", "true");
    expect(hire).toBeEnabled();

    await user.click(hire);
    const dialog = screen.getByRole("dialog", { name: "Hire Your AI Team" });
    await user.click(within(dialog).getByRole("button", { name: "Confirm hire" }));
    expect(screen.getByText("Team Selection Saved")).toBeInTheDocument();
  });

  it("covers loading, empty, error, and permission states", () => {
    const { rerender } = render(<AiCareTeamPage state="loading" />);
    expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
    rerender(<AiCareTeamPage state="empty" />);
    expect(screen.getByText("No AI Teammates Yet")).toBeInTheDocument();
    rerender(<AiCareTeamPage state="error" />);
    expect(screen.getByRole("alert")).toHaveTextContent("AI Care Team Could Not Load");
    rerender(<AiCareTeamPage state="permission" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Permission Needed");
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(<AiCareTeamPage />);
    expect((await axe(container)).violations).toEqual([]);
  });
});

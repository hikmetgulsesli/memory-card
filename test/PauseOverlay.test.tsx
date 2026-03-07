import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PauseOverlay } from "@/components/PauseOverlay";

describe("PauseOverlay", () => {
  const defaultProps = {
    isOpen: true,
    onResume: vi.fn(),
    onRestart: vi.fn(),
    onMainMenu: vi.fn(),
    time: "02:45",
    moves: 32,
    matched: "4/8",
  };

  it("renders nothing when isOpen is false", () => {
    const { container } = render(
      <PauseOverlay {...defaultProps} isOpen={false} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders pause overlay when isOpen is true", () => {
    render(<PauseOverlay {...defaultProps} />);

    expect(screen.getByText("Game Paused")).toBeInTheDocument();
    expect(screen.getByTestId("pause-time")).toHaveTextContent("02:45");
    expect(screen.getByTestId("pause-moves")).toHaveTextContent("32");
    expect(screen.getByTestId("pause-matched")).toHaveTextContent("4/8");
  });

  it("displays correct stats", () => {
    render(
      <PauseOverlay
        {...defaultProps}
        time="05:30"
        moves={15}
        matched="6/12"
      />
    );

    expect(screen.getByTestId("pause-time")).toHaveTextContent("05:30");
    expect(screen.getByTestId("pause-moves")).toHaveTextContent("15");
    expect(screen.getByTestId("pause-matched")).toHaveTextContent("6/12");
  });

  it("calls onResume when Resume button is clicked", () => {
    const onResume = vi.fn();
    render(<PauseOverlay {...defaultProps} onResume={onResume} />);

    fireEvent.click(screen.getByTestId("resume-button"));
    expect(onResume).toHaveBeenCalledTimes(1);
  });

  it("calls onResume when backdrop is clicked", () => {
    const onResume = vi.fn();
    render(<PauseOverlay {...defaultProps} onResume={onResume} />);

    fireEvent.click(screen.getByTestId("pause-backdrop"));
    expect(onResume).toHaveBeenCalledTimes(1);
  });

  it("calls onRestart when Restart Level button is clicked", () => {
    const onRestart = vi.fn();
    render(<PauseOverlay {...defaultProps} onRestart={onRestart} />);

    fireEvent.click(screen.getByTestId("restart-button"));
    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  it("calls onMainMenu when Main Menu button is clicked", () => {
    const onMainMenu = vi.fn();
    render(<PauseOverlay {...defaultProps} onMainMenu={onMainMenu} />);

    fireEvent.click(screen.getByTestId("main-menu-button"));
    expect(onMainMenu).toHaveBeenCalledTimes(1);
  });

  it("renders all action buttons", () => {
    render(<PauseOverlay {...defaultProps} />);

    expect(screen.getByTestId("resume-button")).toBeInTheDocument();
    expect(screen.getByTestId("restart-button")).toBeInTheDocument();
    expect(screen.getByTestId("main-menu-button")).toBeInTheDocument();
  });

  it("renders stats labels", () => {
    render(<PauseOverlay {...defaultProps} />);

    expect(screen.getByText("Time")).toBeInTheDocument();
    expect(screen.getByText("Moves")).toBeInTheDocument();
    expect(screen.getByText("Matched")).toBeInTheDocument();
  });

  it("has correct accessibility attributes when open", () => {
    render(<PauseOverlay {...defaultProps} />);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", "pause-title");

    const title = screen.getByRole("heading", { name: "Game Paused" });
    expect(title).toHaveAttribute("id", "pause-title");
  });

  it("calls onResume when Escape key is pressed", () => {
    const onResume = vi.fn();
    render(<PauseOverlay {...defaultProps} onResume={onResume} />);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onResume).toHaveBeenCalledTimes(1);
  });
});

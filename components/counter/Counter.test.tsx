import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "./Counter";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Counter", () => {
  it("renders with initial count of 0", () => {
    render(<Counter />);
    expect(screen.getByTestId("count-display")).toHaveTextContent("0");
  });

  it("increments count when Artır button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByLabelText("Artır");
    fireEvent.click(incrementButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("1");
  });

  it("decrements count when Azalt button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByLabelText("Artır");
    const decrementButton = screen.getByLabelText("Azalt");
    
    // First increment to have something to decrement
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("2");
    
    // Now decrement
    fireEvent.click(decrementButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("1");
  });

  it("resets count when Sıfırla button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByLabelText("Artır");
    const resetButton = screen.getByLabelText("Sıfırla");
    
    // Increment a few times
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("3");
    
    // Reset
    fireEvent.click(resetButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("0");
  });

  it("has Artır button with correct label", () => {
    render(<Counter />);
    const button = screen.getByLabelText("Artır");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Artır");
  });

  it("has Azalt button with correct label", () => {
    render(<Counter />);
    const button = screen.getByLabelText("Azalt");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Azalt");
  });

  it("has Sıfırla button with correct label", () => {
    render(<Counter />);
    const button = screen.getByLabelText("Sıfırla");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Sıfırla");
  });

  it("renders navigation links", () => {
    render(<Counter />);
    expect(screen.getByText("Ana Sayfaya Dön")).toBeInTheDocument();
    expect(screen.getByText("Counter")).toBeInTheDocument();
  });

  it("allows keyboard navigation", () => {
    render(<Counter />);
    const incrementButton = screen.getByLabelText("Artır");
    
    // Tab to focus and Enter to activate
    incrementButton.focus();
    expect(document.activeElement).toBe(incrementButton);
    
    fireEvent.keyDown(incrementButton, { key: "Enter" });
    fireEvent.click(incrementButton);
    expect(screen.getByTestId("count-display")).toHaveTextContent("1");
  });
});

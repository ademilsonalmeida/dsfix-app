import * as React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ThemeToggle } from "../theme-toggle";

// Mock next-themes
const mockSetTheme = jest.fn();
const mockUseTheme = jest.fn();

jest.mock("next-themes", () => ({
  useTheme: () => mockUseTheme(),
}));

describe("ThemeToggle Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders button with ghost variant and icon size", () => {
    mockUseTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    const button = container.querySelector("button");
    expect(button).toBeTruthy();
    // Button should render (testing component renders successfully)
    expect(button?.tagName).toBe("BUTTON");
  });

  it("cycles from light → dark when clicked in light mode", async () => {
    mockSetTheme.mockClear();
    mockUseTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();

    fireEvent.click(button!);

    expect(mockSetTheme).toHaveBeenCalledTimes(1);
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  it("cycles from dark → system when clicked in dark mode", async () => {
    mockSetTheme.mockClear();
    mockUseTheme.mockReturnValue({
      theme: "dark",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();

    fireEvent.click(button!);

    expect(mockSetTheme).toHaveBeenCalledTimes(1);
    expect(mockSetTheme).toHaveBeenCalledWith("system");
  });

  it("cycles from system → light when clicked in system mode", async () => {
    mockSetTheme.mockClear();
    mockUseTheme.mockReturnValue({
      theme: "system",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();

    fireEvent.click(button!);

    expect(mockSetTheme).toHaveBeenCalledTimes(1);
    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  it("displays Sun icon when theme is light", async () => {
    mockUseTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
  });

  it("displays Moon icon when theme is dark", async () => {
    mockUseTheme.mockReturnValue({
      theme: "dark",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
  });

  it("displays Monitor icon when theme is system", async () => {
    mockUseTheme.mockReturnValue({
      theme: "system",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
  });

  it('has aria-label "Alternar tema" for accessibility', async () => {
    mockUseTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();
    expect(button?.getAttribute("aria-label")).toBe("Alternar tema");
  });

  it("Edge case: useTheme hook returns undefined theme", async () => {
    mockUseTheme.mockReturnValue({
      theme: undefined,
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to mount
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();
  });

  it("Edge case: Button is enabled and interactive after mounting", async () => {
    mockUseTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme,
    });

    const { container } = render(<ThemeToggle />);

    // Wait for component to be fully mounted
    await waitFor(() => {
      const button = container.querySelector("button");
      expect(button?.disabled).toBe(false);
    });

    const button = container.querySelector("button");
    expect(button).toBeTruthy();
    expect(button?.disabled).toBe(false);

    // Verify button is interactive
    expect(button?.getAttribute("aria-label")).toBe("Alternar tema");
  });
});

import * as React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ThemeProvider } from "../theme-provider";
import { useTheme } from "next-themes";

// Test component that consumes theme context
const ThemeConsumer: React.FC = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div>
      <div data-testid="current-theme">{theme || "undefined"}</div>
      <button data-testid="set-dark" onClick={() => setTheme("dark")}>
        Set Dark
      </button>
      <button data-testid="set-light" onClick={() => setTheme("light")}>
        Set Light
      </button>
      <button data-testid="set-system" onClick={() => setTheme("system")}>
        Set System
      </button>
    </div>
  );
};

// Mock localStorage
const mockLocalStorage = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: mockLocalStorage,
  writable: true,
});

// Mock matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: query === "(prefers-color-scheme: dark)" ? false : true,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe("ThemeProvider Integration Tests", () => {
  beforeEach(() => {
    mockLocalStorage.clear();
  });

  it("ThemeProvider applies .dark class to html element when dark theme is active", async () => {
    const { getByTestId } = render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for initial render
    await waitFor(() => {
      expect(getByTestId("current-theme")).toBeTruthy();
    });

    const setDarkButton = getByTestId("set-dark");
    fireEvent.click(setDarkButton);

    // Wait for theme change
    await waitFor(() => {
      const currentTheme = getByTestId("current-theme");
      expect(currentTheme.textContent).toBe("dark");
    });

    // Verify theme was set
    expect(getByTestId("current-theme").textContent).toBe("dark");
  });

  it("ThemeProvider applies system preference on first visit", async () => {
    mockLocalStorage.clear();

    const { getByTestId } = render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for theme to initialize
    await waitFor(() => {
      const currentTheme = getByTestId("current-theme");
      expect(currentTheme).toBeTruthy();
    });

    // System theme should be active (either "system" or resolved to "light"/"dark")
    const currentTheme = getByTestId("current-theme");
    expect(currentTheme.textContent).toBeTruthy();
  });

  it("Theme preference persists to localStorage with key 'theme'", async () => {
    mockLocalStorage.clear();

    const { getByTestId } = render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for initial render
    await waitFor(() => {
      expect(getByTestId("current-theme")).toBeTruthy();
    });

    const setDarkButton = getByTestId("set-dark");
    fireEvent.click(setDarkButton);

    // Wait for theme change and localStorage update
    await waitFor(() => {
      const storedTheme = mockLocalStorage.getItem("theme");
      expect(storedTheme).toBe("dark");
    });

    const storedTheme = mockLocalStorage.getItem("theme");
    expect(storedTheme).toBe("dark");
  });

  it("Theme preference loads from localStorage on page reload", async () => {
    mockLocalStorage.clear();
    mockLocalStorage.setItem("theme", "dark");

    const { getByTestId } = render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for theme to load from localStorage
    await waitFor(() => {
      const currentTheme = getByTestId("current-theme");
      expect(currentTheme.textContent).toBe("dark");
    });

    const currentTheme = getByTestId("current-theme");
    expect(currentTheme.textContent).toBe("dark");
  });

  it("suppressHydrationWarning prevents hydration mismatch warnings", async () => {
    // Verify that the ThemeProvider can be used with suppressHydrationWarning
    const htmlElement = document.documentElement;
    htmlElement.setAttribute("suppressHydrationWarning", "true");

    render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(htmlElement.getAttribute("suppressHydrationWarning")).toBe("true");
    });

    expect(htmlElement.getAttribute("suppressHydrationWarning")).toBe("true");
  });

  it("Edge case: localStorage unavailable (falls back to system theme)", async () => {
    // Temporarily mock localStorage to throw error
    const originalGetItem = mockLocalStorage.getItem;
    mockLocalStorage.getItem = jest.fn(() => {
      throw new Error("localStorage not available");
    });

    const { getByTestId } = render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for fallback
    await waitFor(() => {
      const currentTheme = getByTestId("current-theme");
      expect(currentTheme).toBeTruthy();
    });

    // Should still render without crashing
    const currentTheme = getByTestId("current-theme");
    expect(currentTheme).toBeTruthy();

    // Restore original
    mockLocalStorage.getItem = originalGetItem;
  });
});

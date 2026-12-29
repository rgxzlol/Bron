"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

const STORAGE_KEY = "bron-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const resolved: Theme = saved === "dark" || saved === "light"
      ? saved
      : media.matches
        ? "dark"
        : "light";

    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
    const frame = window.requestAnimationFrame(() => setTheme(resolved));

    if (saved !== "dark" && saved !== "light") {
      const handleSystemTheme = (event: MediaQueryListEvent) => {
        const next: Theme = event.matches ? "dark" : "light";
        setTheme(next);
        document.documentElement.dataset.theme = next;
        document.documentElement.style.colorScheme = next;
      };
      media.addEventListener("change", handleSystemTheme);
      return () => {
        window.cancelAnimationFrame(frame);
        media.removeEventListener("change", handleSystemTheme);
      };
    }

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

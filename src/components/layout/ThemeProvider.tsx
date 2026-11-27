"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
  initialTheme,
}: {
  children: React.ReactNode;
  initialTheme: Theme;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  // Sync theme with document class only if it actually differs from server-rendered HTML
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      if (!root.classList.contains("dark")) {
        root.classList.add("dark");
      }
    } else {
      if (root.classList.contains("dark")) {
        root.classList.remove("dark");
      }
    }
  }, [theme]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    // Set cookie for 1 year
    document.cookie = `theme=${newTheme}; path=/; max-age=31536000; SameSite=Lax`;

    const root = window.document.documentElement;
    if (newTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const nextTheme = prev === "light" ? "dark" : "light";
      document.cookie = `theme=${nextTheme}; path=/; max-age=31536000; SameSite=Lax`;
      const root = window.document.documentElement;
      if (nextTheme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
      return nextTheme;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

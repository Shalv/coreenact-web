import React, { createContext, useContext, useEffect } from "react";

export type ThemeMode = "light" | "dark";

interface ThemeContextType {
  theme: ThemeMode;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * The site ships in one theme: the white canvas the whole design system is
 * written against. The switcher has been removed, so nothing can turn the dark
 * palette on - and a returning visitor who chose it earlier is brought back to
 * light on mount, because a preference with no control left is a trap.
 *
 * The provider stays because the backdrop and the orbiting sphere ask `isDark`
 * before they pick their artwork. The dark rules in index.css and the `dark:`
 * utilities across the components stay in place, simply inert.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.setAttribute("data-theme", "light");
    try {
      localStorage.removeItem("coreenact_theme");
    } catch {
      // localStorage not available
    }
  }, []);

  const value: ThemeContextType = { theme: "light", isDark: false };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

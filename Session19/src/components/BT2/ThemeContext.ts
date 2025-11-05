import { createContext } from "react";

export type Theme = "light" | "dark";

export type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

// chỉ export context
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

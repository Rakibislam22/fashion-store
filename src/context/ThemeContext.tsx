"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from "react";

type Theme = "taaga" | "taaga-dark";

interface ThemeState {
    theme: Theme;
    isLoading: boolean; // same lesson from CartContext — avoid hydration flash + extra setState calls
}

type ThemeAction =
    | { type: "TOGGLE" }
    | { type: "HYDRATE"; payload: Theme };

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
    switch (action.type) {
        case "HYDRATE":
            return { theme: action.payload, isLoading: false };
        case "TOGGLE": {
            const nextTheme: Theme = state.theme === "taaga" ? "taaga-dark" : "taaga";
            if (typeof window !== "undefined") {
                localStorage.setItem("theme", nextTheme);
                document.documentElement.setAttribute("data-theme", nextTheme);
            }
            return { ...state, theme: nextTheme };
        }
        default:
            return state;
    }
}

const ThemeContext = createContext<{
    theme: Theme;
    toggleTheme: () => void;
    isLoading: boolean;
} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(themeReducer, { theme: "taaga", isLoading: true });

    // Read persisted theme (or system preference) once, after mount — one dispatch call only
    useEffect(() => {
        const saved = localStorage.getItem("theme") as Theme | null;
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initial: Theme = saved ?? (prefersDark ? "taaga-dark" : "taaga");
        document.documentElement.setAttribute("data-theme", initial);
        dispatch({ type: "HYDRATE", payload: initial });
    }, []);

    const toggleTheme = () => dispatch({ type: "TOGGLE" });

    return (
        <ThemeContext.Provider value={{ theme: state.theme, toggleTheme, isLoading: state.isLoading }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within a ThemeProvider");
    return context;
}

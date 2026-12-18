import { createContext, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const ThemeContext = createContext();

const THEME_TRANSITION_DURATION = 680;
const THEME_TRANSITION_EASING = "cubic-bezier(0.22, 0.86, 0.28, 1)";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = (event) => {
    if (isTransitioningRef.current) return;

    const nextTheme = theme === "light" ? "dark" : "light";
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    if (
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion
    ) {
      setTheme(nextTheme);
      return;
    }

    let originX = window.innerWidth;
    let originY = 0;
    const targetEl = event?.currentTarget;
    if (targetEl instanceof Element) {
      const rect = targetEl.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    const endRadius = Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY)
    );
    const featherWidth = 18;

    isTransitioningRef.current = true;
    document.documentElement.style.setProperty("--theme-reveal-x", `${originX}px`);
    document.documentElement.style.setProperty("--theme-reveal-y", `${originY}px`);

    try {
      const transition = document.startViewTransition(() => {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(nextTheme);
        localStorage.setItem("theme", nextTheme);
        flushSync(() => {
          setTheme(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              "--theme-reveal-r": ["0px", `${endRadius + featherWidth}px`],
            },
            {
              duration: THEME_TRANSITION_DURATION,
              easing: THEME_TRANSITION_EASING,
              fill: "forwards",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // Theme state already updated inside startViewTransition callback.
        });

      transition.finished.finally(() => {
        document.documentElement.style.removeProperty("--theme-reveal-x");
        document.documentElement.style.removeProperty("--theme-reveal-y");
        isTransitioningRef.current = false;
      });
    } catch {
      document.documentElement.style.removeProperty("--theme-reveal-x");
      document.documentElement.style.removeProperty("--theme-reveal-y");
      isTransitioningRef.current = false;
      setTheme(nextTheme);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}

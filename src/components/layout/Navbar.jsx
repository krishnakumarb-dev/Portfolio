import "./navbar.css";
import { useRef, useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import useTheme from "../../hooks/useTheme";
import useActiveSection from "../../hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

let hasPlayedNavbarIntro = false;

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, navigateToSection] = useActiveSection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isDark = theme === "dark";
  const hasMountedRef = useRef(false);
  const [skipIntro] = useState(
    () => hasPlayedNavbarIntro || Boolean(shouldReduceMotion)
  );

  useEffect(() => {
    hasMountedRef.current = true;
    const timer = setTimeout(() => {
      hasPlayedNavbarIntro = true;
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    navigateToSection(id);
    setMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-12 pointer-events-none">
      <motion.div
        className="max-w-7xl mx-auto pointer-events-auto"
        initial={skipIntro ? false : { opacity: 0, y: -32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="w-full px-4 sm:px-5 py-2.5 rounded-[30px] bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-md border border-light-outline-subtle dark:border-dark-outline-subtle shadow-[0_8px_30px_rgba(15,23,42,0.06)] flex items-center justify-between gap-4">
          {/* Left: Brand Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center gap-3 shrink-0"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-full bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink inline-flex items-center justify-center font-headline text-[15px] font-semibold">
              KK
            </span>
            <span className="font-headline text-[15px] sm:text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Krishna Kumar
            </span>
          </a>

          {/* Center: Segmented Navigation Dock with Gliding Active Pill */}
          <LayoutGroup id="navbar-nav">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-light-surface-card dark:bg-dark-surface-card border border-light-outline-subtle dark:border-dark-outline-subtle"
            >
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => handleNavClick(e, id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-4 py-1.5 rounded-full font-body text-[14px] leading-[20px] font-semibold transition-colors duration-150 ${
                      isActive
                        ? "text-light-on-ink dark:text-dark-on-primary"
                        : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        className="absolute inset-0 rounded-full bg-light-ink-card dark:bg-dark-primary"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.01 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right: Theme Switch + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className={`theme-switch${isDark ? " is-dark" : ""}`}
              onClick={toggleTheme}
            >
              <motion.span
                className="theme-switch-knob"
                initial={false}
                animate={{
                  x: isDark ? 24 : 0,
                  scaleX:
                    shouldReduceMotion || !hasMountedRef.current
                      ? 1
                      : [1, 1.32, 1],
                  scaleY:
                    shouldReduceMotion || !hasMountedRef.current
                      ? 1
                      : [1, 0.9, 1],
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : {
                        x: { duration: 0.26, ease: [0.32, 0.72, 0, 1] },
                        scaleX: { duration: 0.26, times: [0, 0.45, 1], ease: "easeInOut" },
                        scaleY: { duration: 0.26, times: [0, 0.45, 1], ease: "easeInOut" },
                      }
                }
              />
            </button>

            <button
              type="button"
              className="lg:hidden w-9 h-9 rounded-xl bg-light-surface-bento dark:bg-dark-surface-bento text-light-on-surface dark:text-dark-on-surface inline-flex items-center justify-center cursor-pointer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden mt-2 p-2 rounded-2xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-md border border-light-outline-subtle dark:border-dark-outline-subtle shadow-[0_12px_32px_rgba(15,23,42,0.1)] grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5"
          >
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-2 sm:px-3.5 rounded-xl sm:rounded-full font-body text-[14px] leading-[20px] font-semibold text-center transition-colors duration-150 ${
                    isActive
                      ? "bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary"
                      : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-bento dark:hover:bg-dark-surface-bento"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>
        )}
      </motion.div>
    </header>
  );
}

export default Navbar;

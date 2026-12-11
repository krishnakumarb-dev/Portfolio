import { useEffect } from "react";
import { Link } from "react-router-dom";
import useTheme from "../../hooks/useTheme";

function NotFound() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 — Page Not Found · Krishna Kumar";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased">
      <div className="min-h-screen w-full max-w-7xl mx-auto py-5 px-5 sm:py-6 sm:px-6 lg:px-12 flex flex-col justify-between gap-6 sm:gap-8">
        {/* Minimal Header */}
        <header className="w-full flex items-center justify-between gap-3 sm:gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-light-ink-card dark:bg-dark-ink-card text-light-on-ink dark:text-dark-on-ink inline-flex items-center justify-center font-headline text-[16px] leading-[24px] font-semibold">
              KK
            </span>
            <span className="font-headline text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-tight">
              Krishna Kumar
            </span>
          </Link>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggleTheme}
            className="w-11 h-6 p-0.5 sm:w-12 sm:h-7 sm:p-1 rounded-full bg-light-outline dark:bg-dark-primary hover:opacity-90 inline-flex items-center transition-colors duration-200 cursor-pointer shrink-0"
          >
            <span
              className={`w-5 h-5 rounded-full bg-light-surface-card dark:bg-dark-on-primary transition-transform duration-200 ${
                isDark ? "translate-x-5" : "translate-x-0"
              }`}
              aria-hidden="true"
            />
          </button>
        </header>

        {/* Centered Minimal 404 Canvas */}
        <main className="flex-1 flex flex-col items-center justify-center text-center max-w-lg mx-auto gap-5 sm:gap-6">
          <span className="font-headline text-[72px] leading-[76px] tracking-[-2.2px] sm:text-[84px] sm:leading-[88px] sm:tracking-[-2.5px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            404
          </span>

          <div className="flex flex-col gap-2.5 sm:gap-3">
            <h1 className="font-headline text-[28px] leading-[34px] tracking-[-0.6px] sm:text-[32px] sm:leading-[38px] sm:tracking-[-0.75px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              Page Not Found
            </h1>
            <p className="font-body text-[15px] leading-[23px] sm:text-[18px] sm:leading-[28px] text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved.
            </p>
          </div>

          <Link
            to="/"
            className="mt-2 px-6 py-3.5 rounded-xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover transition-colors duration-150 inline-flex items-center gap-2.5"
          >
            <span className="font-body text-[14px] leading-[20px] font-semibold">
              Back to Home
            </span>
            <span
              className="material-symbols-outlined text-[16px] leading-none"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </Link>
        </main>

        {/* Quiet Copyright */}
        <footer className="w-full text-center">
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            &copy; {new Date().getFullYear()} Krishna Kumar
          </p>
        </footer>
      </div>
    </div>
  );
}

export default NotFound;

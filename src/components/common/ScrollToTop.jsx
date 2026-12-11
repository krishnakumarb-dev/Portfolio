import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./scrollToTop.css";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollTop}
          aria-label="Back to top"
          title="Back to top"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-top fixed right-6 bottom-6 sm:right-8 sm:bottom-8 z-[999] w-12 h-12 rounded-2xl bg-light-ink-card dark:bg-dark-primary text-light-on-ink dark:text-dark-on-primary hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover border border-light-ink-divider/50 dark:border-dark-primary/30 shadow-[0_12px_28px_rgba(20,24,33,0.22)] inline-flex items-center justify-center cursor-pointer transition-colors duration-150"
        >
          <span
            className="scroll-top-icon material-symbols-outlined text-[20px] leading-none"
            aria-hidden="true"
          >
            arrow_upward
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default ScrollToTop;

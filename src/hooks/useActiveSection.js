import { useEffect, useState, useRef, useCallback } from "react";

const SECTION_IDS = ["home", "about", "skills", "projects", "experience", "contact"];

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.replace("#", "");
    return SECTION_IDS.includes(hash) ? hash : "home";
  });

  const lockedTargetRef = useRef(null);
  const unlockTimerRef = useRef(null);

  const clearScrollLock = useCallback(() => {
    lockedTargetRef.current = null;
    if (unlockTimerRef.current) {
      clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }, []);

  const navigateToSection = useCallback(
    (id) => {
      if (!SECTION_IDS.includes(id)) return;
      clearScrollLock();
      lockedTargetRef.current = id;
      setActiveSection(id);
      unlockTimerRef.current = setTimeout(clearScrollLock, 950);
    },
    [clearScrollLock]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (SECTION_IDS.includes(hash)) {
        setActiveSection(hash);
      }
    };

    const updateFromScroll = () => {
      const lockedId = lockedTargetRef.current;
      if (lockedId) {
        const targetEl = document.getElementById(lockedId);
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          const reachedTarget = Math.abs(rect.top) <= 120 || (atBottom && lockedId === "contact");
          if (reachedTarget) {
            clearScrollLock();
          } else {
            return;
          }
        } else {
          clearScrollLock();
        }
      }

      const triggerY = window.innerHeight * 0.35;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection((prev) => {
        if (prev !== current) {
          window.history.replaceState(null, "", `#${current}`);
        }
        return current;
      });
    };

    const handleScrollEnd = () => {
      if (lockedTargetRef.current) {
        clearScrollLock();
        updateFromScroll();
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    updateFromScroll();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      clearScrollLock();
    };
  }, [clearScrollLock]);

  return [activeSection, navigateToSection];
}

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Experience from "../sections/Experience";
import Contact from "../sections/Contact";
import Footer from "./Footer";
import ScrollToTop from "../common/ScrollToTop";

const MAX_OVERSCROLL = 36;
const RELEASE_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 30,
  mass: 0.9,
};

function applyResistance(rawOffset) {
  const sign = rawOffset >= 0 ? 1 : -1;
  const magnitude = Math.abs(rawOffset);
  return sign * ((MAX_OVERSCROLL * magnitude) / (magnitude + 110));
}

function isInsideNestedScroll(target) {
  if (!(target instanceof Element)) return false;
  if (target.closest(".project-modal-scroll-clean, [data-lenis-prevent]")) {
    return true;
  }
  return Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
}

function Layout() {
  const shouldReduceMotion = useReducedMotion();
  const y = useMotionValue(0);
  const rawPullRef = useRef(0);
  const releaseTimerRef = useRef(null);
  const activeAnimRef = useRef(null);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      y.set(0);
      return;
    }

    const springBack = () => {
      rawPullRef.current = 0;
      activeAnimRef.current?.stop();
      if (y.get() !== 0) {
        activeAnimRef.current = animate(y, 0, RELEASE_SPRING);
      }
    };

    const scheduleRelease = () => {
      if (releaseTimerRef.current) {
        clearTimeout(releaseTimerRef.current);
      }
      releaseTimerRef.current = setTimeout(springBack, 120);
    };

    const isAtTop = () => window.scrollY <= 0;
    const isAtBottom = () =>
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 1;

    const handleWheel = (event) => {
      if (isInsideNestedScroll(event.target)) return;

      const dy = event.deltaY;
      if (dy === 0) return;

      const currentY = y.get();

      // If user reverses direction away from boundary, release immediately
      if ((currentY > 0 && dy > 0) || (currentY < 0 && dy < 0)) {
        if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
        springBack();
        return;
      }

      if ((isAtTop() && dy < 0) || (isAtBottom() && dy > 0)) {
        activeAnimRef.current?.stop();
        rawPullRef.current += -dy * 0.45;
        y.set(applyResistance(rawPullRef.current));
        scheduleRelease();
      }
    };

    const handleTouchStart = (event) => {
      if (isInsideNestedScroll(event.target)) {
        touchStartYRef.current = null;
        return;
      }
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
      activeAnimRef.current?.stop();
    };

    const handleTouchMove = (event) => {
      if (touchStartYRef.current === null) return;
      if (isInsideNestedScroll(event.target)) return;

      const currentTouchY = event.touches[0]?.clientY;
      if (typeof currentTouchY !== "number") return;

      const delta = currentTouchY - touchStartYRef.current;
      touchStartYRef.current = currentTouchY;

      const currentY = y.get();

      if (currentY > 0 && delta < 0) {
        rawPullRef.current = Math.max(0, rawPullRef.current + delta);
        y.set(rawPullRef.current === 0 ? 0 : applyResistance(rawPullRef.current));
        return;
      }

      if (currentY < 0 && delta > 0) {
        rawPullRef.current = Math.min(0, rawPullRef.current + delta);
        y.set(rawPullRef.current === 0 ? 0 : applyResistance(rawPullRef.current));
        return;
      }

      if ((isAtTop() && delta > 0) || (isAtBottom() && delta < 0)) {
        rawPullRef.current += delta;
        y.set(applyResistance(rawPullRef.current));
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
      springBack();
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", handleTouchEnd);
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
      activeAnimRef.current?.stop();
    };
  }, [shouldReduceMotion, y]);

  return (
    <>
      <Navbar />

      <motion.main style={{ y }} className="will-change-transform">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </motion.main>

      <ScrollToTop />
    </>
  );
}

export default Layout;

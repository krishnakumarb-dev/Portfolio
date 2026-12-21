import { createContext, useContext, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const MagneticContext = createContext(null);

const DEFAULT_SPRING = {
  stiffness: 260,
  damping: 20,
  mass: 0.5,
};

export function MagneticItem({
  children,
  className = "",
  strength = 0.5,
  spring = { stiffness: 300, damping: 18, mass: 0.42 },
}) {
  const ctx = useContext(MagneticContext);
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);

  const scaledX = useTransform(ctx ? ctx.rawX : fallbackX, (v) => v * strength);
  const scaledY = useTransform(ctx ? ctx.rawY : fallbackY, (v) => v * strength);
  const x = useSpring(scaledX, spring);
  const y = useSpring(scaledY, spring);

  if (!ctx || ctx.shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

function MagneticButton({
  children,
  className = "",
  proximity = 56,
  maxPullX = 10,
  maxPullY = 7,
  shellStrength = 0.75,
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const shellScaledX = useTransform(rawX, (v) => v * shellStrength);
  const shellScaledY = useTransform(rawY, (v) => v * shellStrength);
  const x = useSpring(shellScaledX, DEFAULT_SPRING);
  const y = useSpring(shellScaledY, DEFAULT_SPRING);

  useEffect(() => {
    if (shouldReduceMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const isFinePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!isFinePointer) return;

    const reset = () => {
      rawX.set(0);
      rawY.set(0);
    };

    const handleMouseMove = (event) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const nearLeft = rect.left - proximity;
      const nearRight = rect.right + proximity;
      const nearTop = rect.top - proximity;
      const nearBottom = rect.bottom + proximity;

      if (
        event.clientX < nearLeft ||
        event.clientX > nearRight ||
        event.clientY < nearTop ||
        event.clientY > nearBottom
      ) {
        reset();
        return;
      }

      const distOutX = Math.max(
        0,
        rect.left - event.clientX,
        event.clientX - rect.right
      );
      const distOutY = Math.max(
        0,
        rect.top - event.clientY,
        event.clientY - rect.bottom
      );
      const distOut = Math.hypot(distOutX, distOutY);
      const proximityFalloff = Math.max(0, 1 - distOut / proximity);

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normX = (event.clientX - centerX) / (rect.width / 2 + proximity);
      const normY = (event.clientY - centerY) / (rect.height / 2 + proximity);

      rawX.set(normX * maxPullX * (0.45 + 0.55 * proximityFalloff));
      rawY.set(normY * maxPullY * (0.45 + 0.55 * proximityFalloff));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", reset);
    window.addEventListener("blur", reset);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [maxPullX, maxPullY, proximity, rawX, rawY, shouldReduceMotion]);

  return (
    <MagneticContext.Provider value={{ rawX, rawY, shouldReduceMotion }}>
      <div ref={containerRef} className={className}>
        <motion.div
          style={shouldReduceMotion ? undefined : { x, y }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      </div>
    </MagneticContext.Provider>
  );
}

export default MagneticButton;
